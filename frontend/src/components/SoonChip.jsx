import Chip from '@mui/material/Chip'
import { styled } from '@mui/material/styles'

const SoonChip = styled(Chip)(({ theme }) => ({
  color: theme.vars.palette.garden.ink,
  backgroundColor: theme.vars.palette.garden.pot,
  fontWeight: 700,
}))

export default SoonChip
