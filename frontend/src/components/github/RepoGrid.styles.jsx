import { styled } from '@mui/material/styles'
import Typography from '@mui/material/Typography'
import MutedText from '../MutedText'

export const Title = styled(Typography)(({ theme }) => ({
  margin: theme.spacing(12, 0, 4),
  [theme.breakpoints.down('md')]: { marginTop: theme.spacing(8) },
}))

export const Grid = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(3),
  [theme.breakpoints.down('sm')]: { gridTemplateColumns: 'minmax(0, 1fr)' },
}))

export const Card = styled('a')(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  height: '100%',
  minHeight: 200,
  padding: theme.spacing(4),
  borderRadius: 24,
  border: `1px solid ${theme.vars.palette.divider}`,
  color: 'inherit',
  backgroundColor: theme.vars.palette.background.paper,
  textDecoration: 'none',
  overflowWrap: 'anywhere',
  transition: 'transform 250ms, border-color 250ms',
  '&:hover, &:focus-visible': {
    transform: 'translateY(-4px)',
    borderColor: theme.vars.palette.garden.leaf,
  },
}))

export const Description = styled(MutedText)(({ theme }) => ({
  flex: 1,
  margin: theme.spacing(1, 0, 3),
}))

export const Details = styled('div')(({ theme }) => ({
  display: 'flex',
  gap: theme.spacing(3),
  fontWeight: 700,
}))

export const Language = styled('span')(({ theme }) => ({
  '&::before': {
    content: '""',
    display: 'inline-block',
    width: 12,
    height: 12,
    marginRight: theme.spacing(1),
    borderRadius: '50%',
    backgroundColor: theme.vars.palette.garden.leaf,
  },
}))
