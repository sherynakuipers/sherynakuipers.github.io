import { Ellipse, Polygon, Rect, Ring } from './shapes'

const Handle = () => <Ring color="ink" cx="50" cy="38" r="34" />
const Bucket = () => <Polygon color="grey" points="14,34 86,34 80,94 20,94" />
const Surface = () => <Ellipse color="green" cx="50" cy="34" rx="37" ry="10" />

function Drip({ x, length }) {
  return <Rect color="green" x={x} y="34" width="12" height={length} rx="6" />
}

export default function Paint() {
  return (
    <>
      <Handle />
      <Bucket />
      <Surface />
      <Drip x={16} length={16} />
      <Drip x={32} length={38} />
      <Drip x={58} length={24} />
    </>
  )
}
