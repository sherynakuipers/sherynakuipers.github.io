import { styled } from '@mui/material/styles'
import Chapter from './Chapter'

const ChapterPanel = styled(Chapter)(({ theme }) => ({
  padding: theme.spacing(7),
  borderRadius: 32,
  color: theme.vars.palette.garden.cream,
  backgroundColor: theme.vars.palette.garden.olive,
  [theme.breakpoints.down('md')]: { padding: theme.spacing(4) },
}))

export default ChapterPanel
