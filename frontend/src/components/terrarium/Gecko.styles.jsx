import { keyframes } from '@emotion/react'
import { styled } from '@mui/material/styles'
import { motion } from 'motion/react'

const WIDTH = 210
const HEIGHT = 126

const step = keyframes`
  from { rotate: -18deg; }
  to { rotate: 18deg; }
`

const sway = keyframes`
  from { rotate: -7deg; }
  to { rotate: 7deg; }
`

export const Root = styled(motion.svg)({
  position: 'absolute',
  zIndex: 1,
  left: -WIDTH / 2,
  top: -HEIGHT / 2,
  width: WIDTH,
  height: HEIGHT,
  overflow: 'visible',
  pointerEvents: 'none',
})

export const Body = styled('g')(({ theme }) => ({
  fill: theme.vars.palette.garden.pot,
  stroke: 'none',
}))

export const Tail = styled('g')({
  transformOrigin: '80px 60px',
  '@media (prefers-reduced-motion: no-preference)': {
    animation: `${sway} 900ms ease-in-out infinite alternate`,
  },
})

export const Leg = styled('g')(({ theme }) => ({
  fill: 'none',
  stroke: theme.vars.palette.garden.pot,
  strokeWidth: 10,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  '@media (prefers-reduced-motion: no-preference)': {
    '[data-moving="true"] &': {
      animation: `${step} 160ms ease-in-out infinite alternate`,
    },
    '[data-moving="true"] g:nth-of-type(even) > &': { animationDirection: 'alternate-reverse' },
  },
}))

export const Spots = styled('g')(({ theme }) => ({
  fill: theme.vars.palette.garden.ink,
}))

export const Bands = styled('path')(({ theme }) => ({
  fill: 'none',
  stroke: theme.vars.palette.garden.ink,
  strokeWidth: 5,
  strokeLinecap: 'round',
}))

export const Shine = styled('g')(({ theme }) => ({
  fill: theme.vars.palette.garden.cream,
}))
