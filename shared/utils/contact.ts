export interface ContactMessage {
	name: string
	email: string
	message: string
}

export interface ContactFieldError {
	name: keyof ContactMessage
	message: string
}

export interface ContactRequest extends ContactMessage {
	website: string
	token: string
}

export const contactSender = 'razo.codes <noreply@razo.codes>'

export const contactRecipient = 'contact@razo.codes'

export const contactCopyRecipient = 'razmatinyan28@gmail.com'

export const contactLimits = {
	nameMax: 100,
	emailMax: 200,
	messageMin: 10,
	messageMax: 5000,
} as const

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function toTrimmedText(value: unknown) {
	return typeof value === 'string' ? value.trim() : ''
}

export function normalizeContactMessage(input: Partial<Record<keyof ContactMessage, unknown>>): ContactMessage {
	return {
		name: toTrimmedText(input.name).replace(/\s+/g, ' '),
		email: toTrimmedText(input.email),
		message: toTrimmedText(input.message),
	}
}

export function validateContactMessage(message: ContactMessage): ContactFieldError[] {
	const errors: ContactFieldError[] = []

	if (!message.name) {
		errors.push({ name: 'name', message: 'Please enter your name' })
	}
	else if (message.name.length > contactLimits.nameMax) {
		errors.push({ name: 'name', message: `Please keep your name under ${contactLimits.nameMax} characters` })
	}

	if (!message.email) {
		errors.push({ name: 'email', message: 'Please enter your email' })
	}
	else if (message.email.length > contactLimits.emailMax || !emailPattern.test(message.email)) {
		errors.push({ name: 'email', message: 'Please enter a valid email address' })
	}

	if (!message.message) {
		errors.push({ name: 'message', message: 'Please tell me about your idea' })
	}
	else if (message.message.length < contactLimits.messageMin) {
		errors.push({ name: 'message', message: `Please write at least ${contactLimits.messageMin} characters` })
	}
	else if (message.message.length > contactLimits.messageMax) {
		errors.push({ name: 'message', message: `Please keep your message under ${contactLimits.messageMax} characters` })
	}

	return errors
}
