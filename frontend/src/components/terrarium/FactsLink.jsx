import personal from '../../content/personal.json'
import OutlinedArrowLink from '../OutlinedArrowLink'

export default function FactsLink() {
  return <OutlinedArrowLink to="/facts">{personal.factsLink}</OutlinedArrowLink>
}
