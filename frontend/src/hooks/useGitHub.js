import { useEffect, useState } from 'react'
import { getProfile } from '../services/github'

export function useGitHub() {
  const [profile, setProfile] = useState(null)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    const loadProfile = async () => {
      try {
        setProfile(await getProfile(controller.signal))
      } catch {
        if (!controller.signal.aborted) setHasError(true)
      }
    }

    loadProfile()
    return () => controller.abort()
  }, [])

  return { profile, hasError }
}
