import { fetchGithubContributions } from '../shared/utils/github'

interface Env {
	ASSETS: { fetch: (request: Request) => Promise<Response> }
	GITHUB_TOKEN?: string
}

interface WorkerContext {
	waitUntil: (promise: Promise<unknown>) => void
}

const contributionsPath = '/api/github-contributions'
const contributionsCacheSeconds = 3600

async function serveGithubContributions(request: Request, env: Env, context: WorkerContext) {
	const cache = (caches as unknown as { default: Cache }).default
	const cacheKey = new Request(new URL(contributionsPath, request.url))
	const cached = await cache.match(cacheKey)

	if (cached) {
		return cached
	}

	try {
		const contributions = await fetchGithubContributions(env.GITHUB_TOKEN)
		const response = Response.json(contributions, {
			headers: { 'Cache-Control': `public, max-age=${contributionsCacheSeconds}` },
		})
		context.waitUntil(cache.put(cacheKey, response.clone()))
		return response
	}
	catch {
		return Response.json({ error: 'Contributions unavailable' }, { status: 502 })
	}
}

export default {
	async fetch(request: Request, env: Env, context: WorkerContext) {
		const { pathname } = new URL(request.url)

		if (pathname === contributionsPath) {
			return serveGithubContributions(request, env, context)
		}

		return env.ASSETS.fetch(request)
	},
}
