import { styled } from '@mui/material/styles'
import ArrowLink from './ArrowLink'

const OutlinedArrowLink = styled(ArrowLink)(({ theme }) => ({
  color: 'inherit',
  backgroundColor: 'transparent',
  border: '1px solid currentColor',
  '&:hover': { backgroundColor: theme.vars.palette.action.hover },
}))

export default OutlinedArrowLink
