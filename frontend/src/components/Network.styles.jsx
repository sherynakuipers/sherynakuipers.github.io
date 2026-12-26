import { styled } from '@mui/material/styles'
import { motion } from 'motion/react'

export const Svg = styled('svg')(({ theme }) => ({
  width: '100%',
  overflow: 'visible',
  fill: theme.vars.palette.garden.web,
  stroke: theme.vars.palette.garden.web,
}))

export const Line = styled(motion.line)({
  strokeWidth: 0.25,
  strokeDasharray: '1.2 1',
  opacity: 0.7,
})

export const Dot = styled(motion.circle)({
  r: 0.8,
  stroke: 'none',
  '&:nth-of-type(3n + 1)': { r: 1.2 },
})
