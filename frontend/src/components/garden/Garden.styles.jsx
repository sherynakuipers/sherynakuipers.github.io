import { styled } from '@mui/material/styles'
import LeafSprig from './LeafSprig'
import Plant from './Plant'
import WateringCan from './WateringCan'

export const Root = styled('div')(({ theme }) => ({
  position: 'sticky',
  top: 0,
  height: '100svh',
  [theme.breakpoints.down('md')]: { position: 'relative', height: '56svh' },
}))

export const Soil = styled('div')(({ theme }) => ({
  position: 'absolute',
  inset: 0,
  overflow: 'hidden',
  backgroundColor: theme.vars.palette.garden.olive,
  clipPath: 'polygon(0 0, 74% 0, 100% 100%, 0 100%)',
  '&::before': {
    content: '""',
    position: 'absolute',
    left: '46%',
    bottom: '-18%',
    height: '78%',
    aspectRatio: '1',
    borderRadius: '50%',
    transform: 'translateX(-50%)',
    backgroundColor: theme.vars.palette.garden.shade,
  },
  [theme.breakpoints.down('md')]: {
    clipPath: 'polygon(0 0, 100% 0, 100% 84%, 0 100%)',
  },
}))

export const GardenPlant = styled(Plant)(({ theme }) => ({
  position: 'absolute',
  bottom: 0,
  left: '52%',
  height: '66%',
  transform: 'translateX(-50%)',
  [theme.breakpoints.down('md')]: { bottom: '9%' },
}))

export const Can = styled(WateringCan)({
  position: 'absolute',
  top: '15%',
  left: 0,
  height: '27%',
})

export const TopSprig = styled(LeafSprig)(({ theme }) => ({
  position: 'absolute',
  top: -190,
  left: '72%',
  height: 190,
  transform: 'rotate(165deg)',
  [theme.breakpoints.down('md')]: { display: 'none' },
}))

export const BottomSprig = styled(LeafSprig)(({ theme }) => ({
  position: 'absolute',
  bottom: 0,
  right: -40,
  height: 190,
  transform: 'rotate(8deg)',
  [theme.breakpoints.down('md')]: { right: 16, bottom: 20, height: 130 },
}))
