import Typography from '@mui/material/Typography'
import Page from '../components/Page'
import Web from '../components/web/Web'
import personal from '../content/personal.json'

export default function Personal() {
  return (
    <Page title={personal.title}>
      <Typography variant="h2" gutterBottom>
        {personal.web.title}
      </Typography>
      <Web />
    </Page>
  )
}
