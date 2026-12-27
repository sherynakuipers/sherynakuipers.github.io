import { styled } from '@mui/material/styles'
import { motion } from 'motion/react'

export const Stem = styled(motion.path)(({ theme }) => ({
  fill: 'none',
  stroke: theme.vars.palette.garden.ink,
  strokeWidth: 5,
}))

export const LeafShape = styled('path')(({ theme }) => ({
  fill: theme.vars.palette.garden.leaf,
  transition: 'fill 200ms',
  '&[data-wilted="true"]': { fill: theme.vars.palette.garden.wilted },
  '&[data-active="true"]': { fill: theme.vars.palette.garden.pot },
}))

export const Branch = styled('path')(({ theme }) => ({
  stroke: theme.vars.palette.garden.ink,
  strokeWidth: 3,
}))

export const Pot = styled('path')(({ theme }) => ({
  fill: theme.vars.palette.garden.pot,
}))

export const PotRim = styled('path')(({ theme }) => ({
  stroke: theme.vars.palette.garden.ink,
  strokeWidth: 2,
}))

export const LeafGroup = motion.g
