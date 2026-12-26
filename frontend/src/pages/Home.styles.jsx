import Chip from '@mui/material/Chip'
import { styled } from '@mui/material/styles'

export const Root = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: '32% minmax(0, 1fr)',
  [theme.breakpoints.down('md')]: { gridTemplateColumns: 'minmax(0, 1fr)' },
}))

export const Story = styled('div')(({ theme }) => ({
  padding: theme.spacing(0, 5, 10, 8),
  [theme.breakpoints.down('md')]: { padding: theme.spacing(0, 3, 4) },
}))

export const SoonChip = styled(Chip)(({ theme }) => ({
  color: theme.vars.palette.garden.ink,
  backgroundColor: theme.vars.palette.garden.pot,
  fontWeight: 700,
}))
