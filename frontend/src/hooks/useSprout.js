import { animate, useMotionValue, useReducedMotion } from 'motion/react'
import { useEffect } from 'react'

export function useSprout(isActive = true) {
  const sprout = useMotionValue(0)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (!isActive) return
    const animation = animate(sprout, 1, { duration: reducedMotion ? 0 : 1.6 })
    return () => animation.stop()
  }, [sprout, isActive, reducedMotion])

  return sprout
}
