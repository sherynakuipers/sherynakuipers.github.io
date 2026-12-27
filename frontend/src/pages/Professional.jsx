import { styled } from '@mui/material/styles'
import Typography from '@mui/material/Typography'
import ArrowLink from '../components/ArrowLink'
import Page from '../components/Page'
import Reveal from '../components/Reveal'
import TitledSection from '../components/TitledSection'
import professional from '../content/professional.json'

const Paragraph = styled(Typography)(({ theme }) => ({
  maxWidth: '52ch',
  marginBottom: theme.spacing(3),
  fontSize: 'clamp(1.15rem, 1.8vw, 1.45rem)',
  lineHeight: 1.6,
}))

export default function Professional() {
  return (
    <Page title={professional.title}>
      {professional.sections.map(({ title, paragraphs }) => (
        <TitledSection key={title} title={title}>
          <Reveal>
            {paragraphs.map((paragraph) => (
              <Paragraph key={paragraph}>{paragraph}</Paragraph>
            ))}
          </Reveal>
        </TitledSection>
      ))}
      <ArrowLink to="/resume">{professional.link}</ArrowLink>
    </Page>
  )
}
