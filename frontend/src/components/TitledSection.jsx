import { styled } from '@mui/material/styles'
import Typography from '@mui/material/Typography'

const Root = styled('section')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 2fr)',
  alignItems: 'start',
  gap: theme.spacing(6),
  paddingBottom: theme.spacing(14),
  [theme.breakpoints.down('md')]: {
    gridTemplateColumns: 'minmax(0, 1fr)',
    gap: theme.spacing(4),
    paddingBottom: theme.spacing(9),
  },
}))

const Title = styled(Typography)(({ theme }) => ({
  position: 'sticky',
  top: theme.spacing(14),
  [theme.breakpoints.down('md')]: { position: 'static' },
}))

export default function TitledSection({ title, children }) {
  return (
    <Root>
      <Title variant="h2">{title}</Title>
      {children}
    </Root>
  )
}
