import useMediaQuery from '@mui/material/useMediaQuery'
import {
  animate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import { useEffect } from 'react'

const START = 0.35

export function useGrowth() {
  const isDesktop = useMediaQuery((theme) => theme.breakpoints.up('md'))
  const reducedMotion = useReducedMotion()
  const followsScroll = isDesktop && !reducedMotion

  const { scrollYProgress } = useScroll()
  const scroll = useSpring(scrollYProgress, { stiffness: 80, damping: 25 })
  const sprout = useMotionValue(0)

  useEffect(() => {
    const animation = animate(sprout, 1, { duration: reducedMotion ? 0 : 1.6 })
    return () => animation.stop()
  }, [sprout, reducedMotion])

  return useTransform([scroll, sprout], ([scrolled, sprouted]) =>
    followsScroll ? sprouted * (START + (1 - START) * scrolled) : sprouted,
  )
}
