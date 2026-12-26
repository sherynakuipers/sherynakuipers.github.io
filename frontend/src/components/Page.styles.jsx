import Container from '@mui/material/Container'
import { styled } from '@mui/material/styles'
import LeafSprig from './garden/LeafSprig'

export const Header = styled('header')(({ theme }) => ({
  position: 'relative',
  overflow: 'hidden',
  padding: theme.spacing(20, 0, 16),
  color: theme.vars.palette.garden.cream,
  backgroundColor: theme.vars.palette.garden.olive,
  clipPath: 'polygon(0 0, 100% 0, 100% 78%, 0 100%)',
  [theme.breakpoints.down('sm')]: { padding: theme.spacing(15, 0, 10) },
}))

export const Sprig = styled(LeafSprig)(({ theme }) => ({
  position: 'absolute',
  right: '8%',
  bottom: 0,
  height: '75%',
  [theme.breakpoints.down('sm')]: { right: -20 },
}))

export const Content = styled(Container)(({ theme }) => ({
  paddingTop: theme.spacing(8),
  paddingBottom: theme.spacing(12),
}))
