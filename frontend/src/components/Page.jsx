import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import site from '../content/site.json'
import Reveal from './Reveal'
import { Content, Header, Sprig } from './Page.styles'

export default function Page({ title, children }) {
  return (
    <>
      <title>{`${title} | ${site.name}`}</title>
      <Header>
        <Sprig />
        <Container>
          <Reveal>
            <Typography variant="h1">{title}</Typography>
          </Reveal>
        </Container>
      </Header>
      <Content>{children}</Content>
    </>
  )
}
