import Button from '@mui/material/Button'
import { styled } from '@mui/material/styles'
import Typography from '@mui/material/Typography'
import { motion } from 'motion/react'

export const Card = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'flex-start',
  gap: theme.spacing(3),
  minHeight: 340,
  padding: theme.spacing(4),
  borderRadius: 32,
  color: theme.vars.palette.garden.cream,
  backgroundColor: theme.vars.palette.garden.olive,
  [theme.breakpoints.down('md')]: {
    position: 'sticky',
    bottom: theme.spacing(2),
    minHeight: 0,
    gap: theme.spacing(1.5),
    padding: theme.spacing(2.5),
    borderRadius: 24,
    boxShadow: theme.shadows[8],
  },
}))

export const Message = styled(motion.div)({ flex: 1 })

export const Text = styled(Typography)(({ theme }) => ({
  marginTop: theme.spacing(1),
  fontSize: '1.15rem',
  [theme.breakpoints.down('md')]: { fontSize: '1rem' },
}))

export const Controls = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: theme.spacing(2),
  width: '100%',
}))

export const NextButton = styled(Button)(({ theme }) => ({
  flexShrink: 0,
  color: theme.vars.palette.garden.ink,
  backgroundColor: theme.vars.palette.garden.pot,
}))
