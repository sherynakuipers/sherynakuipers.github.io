import CircularProgress from '@mui/material/CircularProgress'
import LoadError from '../components/github/LoadError'
import Profile from '../components/github/Profile'
import RepoGrid from '../components/github/RepoGrid'
import Page from '../components/Page'
import { useGitHub } from '../hooks/useGitHub'

function GitHubContent() {
  const { profile, hasError } = useGitHub()

  if (hasError) return <LoadError />
  if (!profile) return <CircularProgress aria-label="Loading GitHub profile" />

  const { repos, ...details } = profile
  return (
    <>
      <Profile {...details} />
      {repos.length > 0 && <RepoGrid repos={repos} />}
    </>
  )
}

export default function GitHub() {
  return (
    <Page title="GitHub">
      <GitHubContent />
    </Page>
  )
}
