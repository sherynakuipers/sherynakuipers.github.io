import useMediaQuery from '@mui/material/useMediaQuery'
import { useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { useSprout } from './useSprout'

const START = 0.35

export function useGrowth() {
  const isDesktop = useMediaQuery((theme) => theme.breakpoints.up('md'))
  const reducedMotion = useReducedMotion()
  const followsScroll = isDesktop && !reducedMotion

  const { scrollYProgress } = useScroll()
  const scroll = useSpring(scrollYProgress, { stiffness: 80, damping: 25 })
  const sprout = useSprout()

  return useTransform([scroll, sprout], ([scrolled, sprouted]) =>
    followsScroll ? sprouted * (START + (1 - START) * scrolled) : sprouted,
  )
}
