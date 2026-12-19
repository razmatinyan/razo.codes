export interface GithubContributionDay {
	date: string
	count: number
	level: number
}

export interface GithubContributions {
	total: number
	weeks: GithubContributionDay[][]
}

interface GithubCalendarResponse {
	data?: {
		user?: {
			contributionsCollection: {
				contributionCalendar: {
					totalContributions: number
					weeks: {
						contributionDays: {
							date: string
							contributionCount: number
							contributionLevel: string
						}[]
					}[]
				}
			}
		}
	}
}

export const githubLogin = 'razmatinyan'

const contributionLevels: Record<string, number> = {
	NONE: 0,
	FIRST_QUARTILE: 1,
	SECOND_QUARTILE: 2,
	THIRD_QUARTILE: 3,
	FOURTH_QUARTILE: 4,
}

const contributionsQuery = `
	query ($login: String!) {
		user(login: $login) {
			contributionsCollection {
				contributionCalendar {
					totalContributions
					weeks {
						contributionDays {
							date
							contributionCount
							contributionLevel
						}
					}
				}
			}
		}
	}
`

export async function fetchGithubContributions(token: string | undefined, login = githubLogin): Promise<GithubContributions> {
	if (!token) {
		throw new Error('Missing GitHub token')
	}

	const response = await fetch('https://api.github.com/graphql', {
		method: 'POST',
		headers: {
			'Authorization': `Bearer ${token}`,
			'Content-Type': 'application/json',
			'User-Agent': 'razo.codes',
		},
		body: JSON.stringify({ query: contributionsQuery, variables: { login } }),
	})

	if (!response.ok) {
		throw new Error(`GitHub responded with ${response.status}`)
	}

	const { data } = await response.json() as GithubCalendarResponse
	const calendar = data?.user?.contributionsCollection.contributionCalendar

	if (!calendar) {
		throw new Error('GitHub returned no contribution calendar')
	}

	return {
		total: calendar.totalContributions,
		weeks: calendar.weeks.map(week => week.contributionDays.map(day => ({
			date: day.date,
			count: day.contributionCount,
			level: contributionLevels[day.contributionLevel] ?? 0,
		}))),
	}
}
