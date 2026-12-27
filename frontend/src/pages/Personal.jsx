import Page from '../components/Page'
import Terrarium from '../components/terrarium/Terrarium'
import personal from '../content/personal.json'

export default function Personal() {
  return (
    <Page title={personal.title}>
      <Terrarium />
    </Page>
  )
}
