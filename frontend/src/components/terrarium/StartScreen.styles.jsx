import { styled } from '@mui/material/styles'
import AccentButton from '../AccentButton'

export const Overlay = styled('div')(({ theme }) => ({
  position: 'absolute',
  inset: 0,
  display: 'grid',
  placeItems: 'start center',
  padding: theme.spacing(3, 2),
  backgroundColor: 'rgb(0 0 0 / 0.45)',
  cursor: 'default',
  [theme.breakpoints.down('sm')]: { padding: theme.spacing(3, 1) },
}))

export const Card = styled('div')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: theme.spacing(2),
  maxWidth: 520,
  padding: theme.spacing(4),
  borderRadius: 32,
  color: theme.vars.palette.garden.ink,
  backgroundColor: theme.vars.palette.garden.cream,
  textAlign: 'center',
  [theme.breakpoints.down('sm')]: { padding: theme.spacing(3, 1.5) },
}))

export const Choices = styled('div')(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'center',
  gap: theme.spacing(1.5),
}))

export const PlayButton = styled(AccentButton)(({ theme }) => ({
  padding: theme.spacing(1, 4),
  fontSize: '1.25rem',
}))
