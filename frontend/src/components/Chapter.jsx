import { styled } from '@mui/material/styles'
import Typography from '@mui/material/Typography'
import OutlinedArrowLink from './OutlinedArrowLink'
import Reveal from './Reveal'

const Root = styled(Reveal)(({ theme }) => ({
  display: 'grid',
  justifyItems: 'start',
  gap: theme.spacing(4),
  padding: theme.spacing(14, 0),
  [theme.breakpoints.down('md')]: { padding: theme.spacing(8, 0) },
}))

const Text = styled(Typography)({
  maxWidth: '48ch',
  fontSize: 'clamp(1.15rem, 1.6vw, 1.4rem)',
  lineHeight: 1.6,
})

export default function Chapter({ title, text, link, to, children, ...props }) {
  return (
    <Root {...props}>
      <Typography variant="h2">{title}</Typography>
      {text && <Text>{text}</Text>}
      {children}
      <OutlinedArrowLink to={to}>{link}</OutlinedArrowLink>
    </Root>
  )
}
