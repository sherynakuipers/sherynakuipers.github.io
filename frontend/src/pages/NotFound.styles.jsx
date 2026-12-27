import Button from '@mui/material/Button'
import { styled } from '@mui/material/styles'
import Typography from '@mui/material/Typography'
import Plant from '../components/garden/Plant'

export const Root = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'auto minmax(0, 1fr)',
  alignItems: 'center',
  gap: theme.spacing(8),
  [theme.breakpoints.down('sm')]: {
    gridTemplateColumns: 'minmax(0, 1fr)',
    gap: theme.spacing(4),
  },
}))

export const PlantFrame = styled('div')(({ theme }) => ({
  display: 'grid',
  placeItems: 'end center',
  width: 340,
  maxWidth: '100%',
  aspectRatio: '1',
  borderRadius: '50%',
  overflow: 'hidden',
  backgroundColor: theme.vars.palette.garden.olive,
}))

export const SadPlant = styled(Plant)({ height: '88%' })

export const Message = styled(Typography)(({ theme }) => ({
  maxWidth: '34ch',
  marginBottom: theme.spacing(4),
  fontSize: '1.5rem',
}))

export const Actions = styled('div')(({ theme }) => ({
  display: 'flex',
  flexWrap: 'wrap',
  gap: theme.spacing(1.5),
}))

export const WaterButton = styled(Button)(({ theme }) => ({
  color: theme.vars.palette.garden.ink,
  backgroundColor: theme.vars.palette.garden.pot,
}))
