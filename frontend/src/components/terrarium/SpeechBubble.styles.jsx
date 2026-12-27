import { styled } from '@mui/material/styles'
import { motion } from 'motion/react'
import { WORLD } from './movement'

const WIDTH = 440
const MARGIN = 20
const GAP = 115
const ARROW = 36

const getLeft = (x) =>
  Math.min(Math.max(x - WIDTH / 2, MARGIN), WORLD.width - WIDTH - MARGIN)

const isInTopHalf = (y) => y < WORLD.height / 2

const placeBubble = (y) =>
  isInTopHalf(y) ? { top: y + GAP } : { bottom: WORLD.height - y + GAP }

const placeArrow = (y) =>
  isInTopHalf(y) ? { top: -ARROW / 2 } : { bottom: -ARROW / 2 }

export const Bubble = styled(motion.div, {
  shouldForwardProp: (prop) => prop !== 'place',
})(({ theme, place }) => ({
  position: 'absolute',
  zIndex: 2,
  left: getLeft(place.x),
  ...placeBubble(place.y),
  width: WIDTH,
  padding: 28,
  borderRadius: 36,
  color: theme.vars.palette.garden.ink,
  backgroundColor: theme.vars.palette.garden.cream,
  filter: 'drop-shadow(0 6px 14px rgb(0 0 0 / 0.3))',
  pointerEvents: 'none',
  '&::before': {
    content: '""',
    position: 'absolute',
    left: place.x - getLeft(place.x) - ARROW / 2,
    ...placeArrow(place.y),
    width: ARROW,
    height: ARROW,
    borderRadius: 6,
    backgroundColor: 'inherit',
    rotate: '45deg',
  },
}))

export const Header = styled('div')({
  display: 'flex',
  alignItems: 'center',
  gap: 24,
  marginBottom: 16,
})

export const Picture = styled('svg')(({ theme }) => ({
  flexShrink: 0,
  width: 120,
  height: 120,
  padding: 20,
  overflow: 'visible',
  borderRadius: '50%',
  backgroundColor: theme.vars.palette.garden.leaf,
}))

export const Title = styled('h2')(({ theme }) => ({
  ...theme.typography.h3,
  margin: 0,
  fontSize: 38,
  lineHeight: 1.1,
}))

export const Text = styled('p')({ margin: 0, fontSize: 28, lineHeight: 1.35 })
