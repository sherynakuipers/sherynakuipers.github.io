import { styled } from '@mui/material/styles'
import Typography from '@mui/material/Typography'

const MutedText = styled(Typography)(({ theme }) => ({
  color: theme.vars.palette.text.secondary,
}))

export default MutedText
