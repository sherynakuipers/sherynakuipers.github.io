import site from '../content/site.json'

const API_URL = 'https://api.github.com/users'
const CACHE_KEY = 'github-profile'
const MAX_REPOS = 6

const username = new URL(site.githubUrl).pathname.split('/')[1]

async function get(path, signal) {
  const response = await fetch(`${API_URL}/${username}${path}`, { signal })
  if (!response.ok) throw new Error(`GitHub responded with ${response.status}`)
  return response.json()
}

const toRepo = (repo) => ({
  name: repo.name,
  description: repo.description,
  url: repo.html_url,
  language: repo.language,
  stars: repo.stargazers_count,
})

const toProfile = (user, repos) => ({
  username: user.login,
  name: user.name,
  bio: user.bio,
  avatarUrl: user.avatar_url,
  url: user.html_url,
  repoCount: user.public_repos,
  repos: repos
    .filter((repo) => !repo.fork)
    .slice(0, MAX_REPOS)
    .map(toRepo),
})

export async function getProfile(signal) {
  const cached = sessionStorage.getItem(CACHE_KEY)
  if (cached) return JSON.parse(cached)

  const [user, repos] = await Promise.all([
    get('', signal),
    get('/repos?sort=pushed&per_page=100', signal),
  ])
  const profile = toProfile(user, repos)
  sessionStorage.setItem(CACHE_KEY, JSON.stringify(profile))
  return profile
}
