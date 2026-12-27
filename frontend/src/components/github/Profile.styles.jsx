import { styled } from '@mui/material/styles'
import MutedText from '../MutedText'
import Reveal from '../Reveal'

export const Root = styled(Reveal)(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'auto minmax(0, 1fr)',
  alignItems: 'center',
  gap: theme.spacing(6),
  [theme.breakpoints.down('sm')]: {
    gridTemplateColumns: 'minmax(0, 1fr)',
    gap: theme.spacing(3),
  },
}))

export const Avatar = styled('img')(({ theme }) => ({
  width: 200,
  height: 200,
  borderRadius: '50%',
  border: `6px solid ${theme.vars.palette.garden.leaf}`,
  [theme.breakpoints.down('sm')]: { width: 130, height: 130 },
}))

export const Bio = styled(MutedText)(({ theme }) => ({
  maxWidth: '52ch',
  margin: theme.spacing(2, 0, 3),
  fontSize: '1.15rem',
  whiteSpace: 'pre-line',
}))
