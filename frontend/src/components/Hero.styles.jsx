import { styled } from '@mui/material/styles'
import MutedText from './MutedText'
import Portrait from './Portrait'

export const Root = styled('section')(({ theme }) => ({
  minHeight: '100svh',
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)',
  alignItems: 'center',
  gap: theme.spacing(4),
  [theme.breakpoints.down('lg')]: {
    gridTemplateColumns: '1fr',
    alignContent: 'center',
    paddingTop: theme.spacing(12),
  },
  [theme.breakpoints.down('md')]: { paddingTop: theme.spacing(4) },
}))

export const Tagline = styled(MutedText)(({ theme }) => ({
  maxWidth: '34ch',
  margin: theme.spacing(3, 0, 4),
  fontSize: '1.25rem',
}))

export const Actions = styled('div')(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  gap: theme.spacing(1.5),
}))

export const Visual = styled('div')({
  position: 'relative',
  display: 'grid',
  placeItems: 'center',
  width: '100%',
  maxWidth: 520,
  justifySelf: 'center',
})

export const HeroPortrait = styled(Portrait)({ position: 'absolute', width: '60%' })
