import { useEffect, useState } from 'react'

export function useGitHub() {
  const [profile, setProfile] = useState(null)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    const loadProfile = async () => {
      try {
        const response = await fetch('/api/github', { signal: controller.signal })
        if (!response.ok) throw new Error(response.statusText)
        setProfile(await response.json())
      } catch {
        if (!controller.signal.aborted) setHasError(true)
      }
    }

    loadProfile()
    return () => controller.abort()
  }, [])

  return { profile, hasError }
}
