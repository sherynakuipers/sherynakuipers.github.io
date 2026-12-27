import { styled } from '@mui/material/styles'
import Typography from '@mui/material/Typography'
import Page from '../components/Page'
import Reveal from '../components/Reveal'
import Web from '../components/web/Web'
import about from '../content/about.json'

const Intro = styled(Typography)(({ theme }) => ({
  maxWidth: '58ch',
  marginBottom: theme.spacing(12),
  fontSize: 'clamp(1.2rem, 2vw, 1.6rem)',
  lineHeight: 1.6,
}))

export default function About() {
  return (
    <Page title={about.title}>
      <Reveal>
        <Intro>{about.intro}</Intro>
      </Reveal>
      <Typography variant="h2" gutterBottom>
        {about.web.title}
      </Typography>
      <Web />
    </Page>
  )
}
