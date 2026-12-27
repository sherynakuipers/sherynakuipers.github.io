import OutlinedArrowLink from '../components/OutlinedArrowLink'
import Page from '../components/Page'
import Web from '../components/web/Web'
import personal from '../content/personal.json'

export default function Facts() {
  const { title, back } = personal.facts

  return (
    <Page title={title}>
      <OutlinedArrowLink to="/personal">{back}</OutlinedArrowLink>
      <Web />
    </Page>
  )
}
