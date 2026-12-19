export interface Env {
	ASSETS: { fetch: (request: Request) => Promise<Response> }
	GITHUB_TOKEN?: string
	RESEND_API_KEY?: string
	TURNSTILE_SECRET_KEY?: string
}

export type ContactEnv = Pick<Env, 'RESEND_API_KEY' | 'TURNSTILE_SECRET_KEY'>

export interface ContactOptions {
	verifyHuman: boolean
}

export interface WorkerContext {
	waitUntil: (promise: Promise<unknown>) => void
}
