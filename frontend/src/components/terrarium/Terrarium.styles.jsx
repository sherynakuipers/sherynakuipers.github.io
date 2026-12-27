import { styled } from '@mui/material/styles'
import { motion } from 'motion/react'
import { WORLD } from './movement'

export const Canvas = styled('div')(({ theme }) => ({
  position: 'relative',
  height: 580,
  overflow: 'clip',
  scrollMarginBottom: 88,
  borderRadius: 32,
  border: `10px solid ${theme.vars.palette.garden.ink}`,
  borderTopWidth: 28,
  cursor: 'pointer',
  touchAction: 'manipulation',
  userSelect: 'none',
  [theme.breakpoints.down('sm')]: { height: 480, borderRadius: 24 },
}))

export const World = styled(motion.div)({
  position: 'absolute',
  ...WORLD,
  transformOrigin: '0 0',
})

export const StatusBar = styled('div')(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: theme.spacing(2),
  marginTop: theme.spacing(2),
  fontSize: '1.15rem',
  fontWeight: 700,
}))
