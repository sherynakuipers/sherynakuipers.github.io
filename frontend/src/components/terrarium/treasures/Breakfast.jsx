import { Circle, Polygon, Rect } from './shapes'

const Lightning = () => (
  <Polygon color="yellow" points="31,36 18,60 27,60 24,78 38,53 29,53" />
)

function EnergyDrink() {
  return (
    <>
      <Rect color="grey" x="14" y="20" width="28" height="74" rx="6" />
      <Rect color="blue" x="10" y="27" width="36" height="60" rx="4" />
      <Lightning />
    </>
  )
}

const Cap = () => <Rect color="cream" x="60" y="8" width="24" height="12" rx="2" />
const Shoulders = () => <Polygon color="cream" points="62,18 82,18 90,34 54,34" />
const Carton = () => <Rect color="cream" x="54" y="34" width="36" height="60" />

function Label() {
  return (
    <>
      <Rect color="orange" x="54" y="34" width="36" height="14" />
      <Circle color="orange" cx="72" cy="70" r="11" />
    </>
  )
}

function DairyDrink() {
  return (
    <>
      <Cap />
      <Shoulders />
      <Carton />
      <Label />
    </>
  )
}

export default function Breakfast() {
  return (
    <>
      <EnergyDrink />
      <DairyDrink />
    </>
  )
}
