import { Circle, Curve, Ellipse, Place, Rect } from './shapes'

const Handle = () => <Rect color="red" x="43" y="68" width="14" height="32" rx="7" />
const Frame = () => <Ellipse color="red" cx="50" cy="38" rx="35" ry="38" />
const Glass = () => <Ellipse color="sky" cx="50" cy="38" rx="27" ry="30" />
const Shine = () => <Curve color="cream" from="32 26" bend="37 16" to="46 14" />

function Eye({ x }) {
  return (
    <Place x={x} y={36}>
      <Circle color="yellow" r="7" />
      <Circle color="ink" r="4" />
    </Place>
  )
}

function GeckoReflection() {
  return (
    <>
      <Ellipse color="yellow" cx="50" cy="46" rx="16" ry="14" />
      <Eye x={39} />
      <Eye x={61} />
    </>
  )
}

export default function Mirror() {
  return (
    <>
      <Handle />
      <Frame />
      <Glass />
      <GeckoReflection />
      <Shine />
    </>
  )
}
