import { Circle, Curve, Line, Outline, Place } from './shapes'

function Stone({ x, y, color, children }) {
  return (
    <Place x={x} y={y}>
      <Circle color={color} r="22" />
      {children}
    </Place>
  )
}

function Wave({ y }) {
  return (
    <Place x={0} y={y}>
      <Curve color="cream" from="-13 0" bend="-6 -9" to="0 0" />
      <Curve color="cream" from="0 0" bend="6 9" to="13 0" />
    </Place>
  )
}

const Mountain = () => <Outline color="cream" points="-13,9 0,-11 13,9" />

function Flame() {
  return (
    <>
      <Curve color="cream" from="0 -14" bend="22 12" to="0 12" />
      <Curve color="cream" from="0 -14" bend="-22 12" to="0 12" />
    </>
  )
}

function Wind() {
  return (
    <>
      <Line color="cream" x1="-12" y1="-7" x2="6" y2="-7" />
      <Line color="cream" x1="-6" y1="0" x2="13" y2="0" />
      <Line color="cream" x1="-12" y1="7" x2="4" y2="7" />
    </>
  )
}

export default function ElementStones() {
  return (
    <>
      <Stone color="blue" x={26} y={26}>
        <Wave y={-5} />
        <Wave y={6} />
      </Stone>
      <Stone color="green" x={74} y={26}>
        <Mountain />
      </Stone>
      <Stone color="red" x={26} y={74}>
        <Flame />
      </Stone>
      <Stone color="orange" x={74} y={74}>
        <Wind />
      </Stone>
    </>
  )
}
