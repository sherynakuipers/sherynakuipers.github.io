import { styled } from '@mui/material/styles'
import { motion } from 'motion/react'
import Portrait from '../Portrait'

export const Root = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 1fr)',
  alignItems: 'center',
  gap: theme.spacing(5),
  [theme.breakpoints.down('md')]: { gridTemplateColumns: 'minmax(0, 1fr)' },
}))

export const Canvas = styled('div')({ position: 'relative', height: 660 })

export const Links = styled('svg')({
  position: 'absolute',
  width: '100%',
  height: '100%',
})

export const Center = styled(Portrait)(({ theme }) => ({
  position: 'absolute',
  left: '50%',
  top: '50%',
  width: 190,
  transform: 'translate(-50%, -50%)',
  [theme.breakpoints.down('sm')]: { width: 130 },
}))

export const Node = styled(motion.button)(({ theme }) => ({
  position: 'absolute',
  translate: '-50% -50%',
  padding: theme.spacing(1.25, 2),
  borderRadius: 999,
  border: `2px solid ${theme.vars.palette.garden.leaf}`,
  color: theme.vars.palette.text.primary,
  backgroundColor: theme.vars.palette.background.paper,
  font: 'inherit',
  fontWeight: 700,
  whiteSpace: 'nowrap',
  cursor: 'pointer',
  transition: 'background-color 200ms, color 200ms, scale 200ms',
  '&:hover': { scale: '1.08' },
  '&:focus-visible': {
    outline: `3px solid ${theme.vars.palette.primary.main}`,
    outlineOffset: 3,
  },
  '&[data-discovered="true"]': {
    color: theme.vars.palette.garden.ink,
    backgroundColor: theme.vars.palette.garden.leaf,
  },
  '&[aria-pressed="true"]': {
    color: theme.vars.palette.garden.ink,
    borderColor: theme.vars.palette.garden.pot,
    backgroundColor: theme.vars.palette.garden.pot,
  },
  [theme.breakpoints.down('md')]: { scrollMarginBottom: 240 },
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(1, 1.5),
    fontSize: '0.875rem',
  },
}))
