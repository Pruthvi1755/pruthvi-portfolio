import { useCallback, useEffect, useState } from 'react'

export const GITHUB_USERNAME = 'Pruthvi1755'

/**
 * Configurable exclusion list for practice, template, profile, and early static repositories.
 * Future public repositories not listed here (and not in FEATURED_REPO_NAMES) appear automatically.
 */
export const EXCLUDED_GITHUB_REPOS: readonly string[] = [
  'Python_learning',
  'Pruthvi1755',
  'cardeno',
  'AK-MARTIAL-ARTS-CLUB',
  'Game-machine',
  'Cozy-Music',
  'Offbeattrekkers.in',
  'Move-It',
]

export const FEATURED_GITHUB_REPOS: readonly string[] = [
  'Centio.ai---Expense-Tracker',
  'Meal_Loop',
  'SP-DSE-Practice-',
  'Automated-AI-Data-Analyst',
  'phishing_detector',
  'Supply-Chain-Risk-Performance-Decision-Dashboard',
]

export interface GitHubRepo {
  id: number
  name: string
  description: string | null
  html_url: string
  homepage: string | null
  language: string | null
  stargazers_count: number
  forks_count: number
  fork: boolean
  archived: boolean
  updated_at: string
  pushed_at: string
  topics?: string[]
}

interface CachedGitHubPayload {
  timestamp: number
  repos: GitHubRepo[]
}

const CACHE_KEY = `github_repos_cache_${GITHUB_USERNAME}_v2`
const CACHE_TTL_MS = 30 * 60 * 1000 // 30 minutes

function readCache(): CachedGitHubPayload | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = window.localStorage.getItem(CACHE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as CachedGitHubPayload
    if (!Array.isArray(parsed.repos) || typeof parsed.timestamp !== 'number') return null
    return parsed
  } catch {
    return null
  }
}

function writeCache(repos: GitHubRepo[]): void {
  if (typeof window === 'undefined') return
  try {
    const payload: CachedGitHubPayload = { timestamp: Date.now(), repos }
    window.localStorage.setItem(CACHE_KEY, JSON.stringify(payload))
  } catch {
    // Ignore storage quota errors
  }
}

export function filterAndSortRepos(
  repos: GitHubRepo[],
  options: { excludeFeatured?: boolean; extraExclusions?: readonly string[] } = {}
): GitHubRepo[] {
  const { excludeFeatured = true, extraExclusions = [] } = options
  const excludedSet = new Set([
    ...EXCLUDED_GITHUB_REPOS.map(n => n.toLowerCase()),
    ...extraExclusions.map(n => n.toLowerCase()),
    ...(excludeFeatured ? FEATURED_GITHUB_REPOS.map(n => n.toLowerCase()) : []),
  ])

  return repos
    .filter(repo => !repo.fork && !repo.archived && !excludedSet.has(repo.name.toLowerCase()))
    .sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime())
}

export async function fetchPublicGitHubRepos(forceRefresh = false): Promise<{
  repos: GitHubRepo[]
  fromCache: boolean
  rateLimited: boolean
  lastFetched: number | null
  error: string | null
}> {
  const cached = readCache()
  const isFresh = cached && Date.now() - cached.timestamp < CACHE_TTL_MS

  if (!forceRefresh && isFresh) {
    return {
      repos: filterAndSortRepos(cached.repos),
      fromCache: true,
      rateLimited: false,
      lastFetched: cached.timestamp,
      error: null,
    }
  }

  try {
    const response = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`,
      {
        headers: {
          Accept: 'application/vnd.github+json',
        },
      }
    )

    if (response.status === 403 || response.status === 429) {
      const resetHeader = response.headers.get('x-ratelimit-reset')
      const resetTime = resetHeader
        ? new Date(Number(resetHeader) * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        : null
      const rateLimitMsg = resetTime
        ? `GitHub API rate limit reached. Resets around ${resetTime}.`
        : 'GitHub API rate limit reached. Please try again shortly.'

      if (cached) {
        return {
          repos: filterAndSortRepos(cached.repos),
          fromCache: true,
          rateLimited: true,
          lastFetched: cached.timestamp,
          error: rateLimitMsg,
        }
      }

      return {
        repos: [],
        fromCache: false,
        rateLimited: true,
        lastFetched: null,
        error: rateLimitMsg,
      }
    }

    if (!response.ok) {
      throw new Error(`GitHub API responded with status ${response.status}`)
    }

    const data = (await response.json()) as GitHubRepo[]
    writeCache(data)

    return {
      repos: filterAndSortRepos(data),
      fromCache: false,
      rateLimited: false,
      lastFetched: Date.now(),
      error: null,
    }
  } catch (err) {
    if (cached) {
      return {
        repos: filterAndSortRepos(cached.repos),
        fromCache: true,
        rateLimited: false,
        lastFetched: cached.timestamp,
        error: 'Showing cached repositories (network refresh failed).',
      }
    }

    return {
      repos: [],
      fromCache: false,
      rateLimited: false,
      lastFetched: null,
      error: err instanceof Error ? err.message : 'Unable to fetch GitHub repositories.',
    }
  }
}

export function useGitHubRepos() {
  const [repos, setRepos] = useState<GitHubRepo[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [rateLimited, setRateLimited] = useState(false)
  const [fromCache, setFromCache] = useState(false)
  const [lastFetched, setLastFetched] = useState<number | null>(null)

  const load = useCallback(async (forceRefresh = false) => {
    setLoading(true)
    const result = await fetchPublicGitHubRepos(forceRefresh)
    setRepos(result.repos)
    setError(result.error)
    setRateLimited(result.rateLimited)
    setFromCache(result.fromCache)
    setLastFetched(result.lastFetched)
    setLoading(false)
  }, [])

  useEffect(() => {
    void load(false)
  }, [load])

  return {
    repos,
    loading,
    error,
    rateLimited,
    fromCache,
    lastFetched,
    refresh: () => load(true),
  }
}

export function formatRepoDate(isoDate: string): string {
  const date = new Date(isoDate)
  if (Number.isNaN(date.getTime())) return 'Recently'
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}
