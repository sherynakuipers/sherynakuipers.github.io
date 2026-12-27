import Typography from '@mui/material/Typography'
import content from '../../content/github.json'
import Reveal from '../Reveal'
import { Card, Description, Details, Grid, Language, Title } from './RepoGrid.styles'

function RepoCard({ name, description, url, language, stars }) {
  return (
    <Card href={url}>
      <Typography variant="h3">{name}</Typography>
      <Description>{description}</Description>
      <Details>
        {language && <Language>{language}</Language>}
        {stars > 0 && <span>★ {stars}</span>}
      </Details>
    </Card>
  )
}

export default function RepoGrid({ repos }) {
  return (
    <section>
      <Title variant="h2">{content.reposTitle}</Title>
      <Grid>
        {repos.map((repo, index) => (
          <Reveal key={repo.name} delay={(index % 2) * 0.08}>
            <RepoCard {...repo} />
          </Reveal>
        ))}
      </Grid>
    </section>
  )
}
