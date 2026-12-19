import { contactCopyRecipient, contactRecipient, contactSender, normalizeContactMessage, validateContactMessage } from '../shared/utils/contact'
import type { ContactMessage, ContactRequest } from '../shared/utils/contact'
import type { ContactEnv, ContactOptions } from './env'

export const contactPath = '/api/contact'

const maxBodyBytes = 20_000

function jsonError(error: string, status: number, extra: Record<string, unknown> = {}) {
	return Response.json({ error, ...extra }, { status })
}

async function verifyTurnstileToken(token: string, secret: string, remoteIp: string | null) {
	const body = new FormData()
	body.append('secret', secret)
	body.append('response', token)
	if (remoteIp) {
		body.append('remoteip', remoteIp)
	}

	const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body })
	if (!response.ok) return false

	const result = await response.json() as { success?: boolean }
	return result.success === true
}

function formatEmailText(message: ContactMessage) {
	return [
		`Name: ${message.name}`,
		`Email: ${message.email}`,
		'',
		message.message,
	].join('\n')
}

async function sendContactEmail(apiKey: string, message: ContactMessage) {
	const response = await fetch('https://api.resend.com/emails', {
		method: 'POST',
		headers: {
			'Authorization': `Bearer ${apiKey}`,
			'Content-Type': 'application/json',
		},
		body: JSON.stringify({
			from: contactSender,
			to: [contactRecipient],
			bcc: [contactCopyRecipient],
			reply_to: message.email,
			subject: `New message from ${message.name}`,
			text: formatEmailText(message),
		}),
	})

	return response.ok
}

async function readContactRequest(request: Request): Promise<Partial<ContactRequest> | null> {
	const declaredLength = Number(request.headers.get('Content-Length') ?? 0)
	if (declaredLength > maxBodyBytes) return null

	const body = await request.text()
	if (body.length > maxBodyBytes) return null

	try {
		const parsed: unknown = JSON.parse(body)
		return parsed && typeof parsed === 'object' ? parsed as Partial<ContactRequest> : null
	}
	catch {
		return null
	}
}

export async function handleContact(request: Request, env: ContactEnv, options: ContactOptions = { verifyHuman: true }) {
	if (request.method !== 'POST') {
		return new Response(null, { status: 405, headers: { Allow: 'POST' } })
	}

	const resendApiKey = env.RESEND_API_KEY
	const turnstileSecret = env.TURNSTILE_SECRET_KEY ?? ''
	if (!resendApiKey || (options.verifyHuman && !turnstileSecret)) {
		return jsonError('Contact form is not configured', 500)
	}

	const payload = await readContactRequest(request)
	if (!payload) {
		return jsonError('Invalid request', 400)
	}

	if (payload.website) {
		return Response.json({ ok: true })
	}

	const message = normalizeContactMessage(payload)
	const errors = validateContactMessage(message)
	if (errors.length) {
		return jsonError('Invalid message', 400, { errors })
	}

	if (options.verifyHuman) {
		const token = typeof payload.token === 'string' ? payload.token : ''
		const isHuman = token && await verifyTurnstileToken(token, turnstileSecret, request.headers.get('CF-Connecting-IP'))
		if (!isHuman) {
			return jsonError('Verification failed', 403)
		}
	}

	const isSent = await sendContactEmail(resendApiKey, message).catch(() => false)
	if (!isSent) {
		return jsonError('Message could not be sent', 502)
	}

	return Response.json({ ok: true })
}
