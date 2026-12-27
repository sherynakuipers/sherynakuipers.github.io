import { Circle, Curve, Line } from './shapes'

function Seams() {
  return (
    <>
      <Line color="ink" x1="50" y1="8" x2="50" y2="92" />
      <Line color="ink" x1="8" y1="50" x2="92" y2="50" />
      <Curve color="ink" from="20 20" bend="48 50" to="20 80" />
      <Curve color="ink" from="80 20" bend="52 50" to="80 80" />
    </>
  )
}

export default function Basketball() {
  return (
    <>
      <Circle color="orange" cx="50" cy="50" r="42" />
      <Seams />
    </>
  )
}
