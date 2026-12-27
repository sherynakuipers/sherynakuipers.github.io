import Button from '@mui/material/Button'
import { styled } from '@mui/material/styles'

const AccentButton = styled(Button)(({ theme }) => ({
  flexShrink: 0,
  color: theme.vars.palette.garden.ink,
  backgroundColor: theme.vars.palette.garden.pot,
}))

export default AccentButton
