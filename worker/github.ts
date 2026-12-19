import { fetchGithubContributions } from '../shared/utils/github'
import type { Env, WorkerContext } from './env'

export const contributionsPath = '/api/github-contributions'

const contributionsCacheSeconds = 3600

export async function serveGithubContributions(request: Request, env: Env, context: WorkerContext) {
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
