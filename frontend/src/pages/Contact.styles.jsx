import { styled } from '@mui/material/styles'
import Typography from '@mui/material/Typography'

export const Root = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  alignItems: 'start',
  gap: theme.spacing(8),
  [theme.breakpoints.down('md')]: {
    gridTemplateColumns: 'minmax(0, 1fr)',
    gap: theme.spacing(5),
  },
}))

export const Title = styled(Typography)(({ theme }) => ({
  margin: theme.spacing(3, 0),
}))

export const Text = styled(Typography)(({ theme }) => ({
  maxWidth: '42ch',
  marginBottom: theme.spacing(3),
  fontSize: '1.25rem',
}))
