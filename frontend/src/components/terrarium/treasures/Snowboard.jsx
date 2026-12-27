import { Place, Polygon, Rect } from './shapes'

const Board = () => <Rect color="blue" x="-15" y="-50" width="30" height="100" rx="15" />
const Stripe = () => <Polygon color="cream" points="-15,-6 15,-14 15,6 -15,14" />
const Binding = ({ y }) => <Rect color="ink" x="-20" y={y} width="40" height="9" rx="4" />

export default function Snowboard() {
  return (
    <Place x={50} y={50} rotate={20}>
      <Board />
      <Stripe />
      <Binding y={-26} />
      <Binding y={18} />
    </Place>
  )
}
