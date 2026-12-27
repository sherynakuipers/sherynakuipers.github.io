import { Circle, Curve, Ellipse, Place } from './shapes'

const Body = () => <Ellipse color="green" cx="26" cy="34" rx="25" ry="18" />
const Foot = ({ x }) => <Ellipse color="green" cx={x} cy="51" rx="10" ry="5" />
const Smile = () => <Curve color="ink" from="14 34" bend="26 44" to="38 34" />

function Eye({ x }) {
  return (
    <Place x={x} y={14}>
      <Circle color="green" r="10" />
      <Circle color="cream" r="6" />
      <Circle color="ink" r="3" />
    </Place>
  )
}

function Frog({ x, y }) {
  return (
    <Place x={x} y={y}>
      <Foot x={9} />
      <Foot x={43} />
      <Body />
      <Eye x={13} />
      <Eye x={39} />
      <Smile />
    </Place>
  )
}

export default function Frogs() {
  return (
    <>
      <Frog x={0} y={34} />
      <Frog x={48} y={4} />
    </>
  )
}
