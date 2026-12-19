import { contactPath, handleContact } from './contact'
import type { Env, WorkerContext } from './env'
import { contributionsPath, serveGithubContributions } from './github'

export default {
	async fetch(request: Request, env: Env, context: WorkerContext) {
		const { pathname } = new URL(request.url)

		if (pathname === contributionsPath) {
			return serveGithubContributions(request, env, context)
		}

		if (pathname === contactPath) {
			return handleContact(request, env)
		}

		return env.ASSETS.fetch(request)
	},
}
