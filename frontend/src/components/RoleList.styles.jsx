import { styled } from '@mui/material/styles'
import MutedText from './MutedText'

export const List = styled('ul')({ width: '100%', margin: 0, padding: 0, listStyle: 'none' })

export const Row = styled('li')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: '1.4fr 1fr 1fr',
  alignItems: 'baseline',
  gap: theme.spacing(2),
  padding: theme.spacing(2.5, 0),
  borderTop: `1px solid ${theme.vars.palette.divider}`,
  transition: 'padding 250ms, border-color 250ms',
  '&:hover': {
    paddingLeft: theme.spacing(2),
    borderColor: theme.vars.palette.garden.leaf,
  },
  [theme.breakpoints.down('sm')]: { gridTemplateColumns: '1fr', gap: 0 },
}))

export const Period = styled(MutedText)(({ theme }) => ({
  textAlign: 'right',
  [theme.breakpoints.down('sm')]: { textAlign: 'left' },
}))
