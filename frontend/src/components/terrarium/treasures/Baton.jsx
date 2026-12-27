import { Circle, Place, Rect } from './shapes'

const Stick = () => <Rect color="grey" x="-42" y="-4" width="84" height="8" />
const Grip = () => <Rect color="cream" x="-12" y="-5" width="24" height="10" rx="3" />
const BigTip = () => <Circle color="red" cx="-42" r="12" />
const SmallTip = () => <Circle color="red" cx="42" r="9" />

export default function Baton() {
  return (
    <Place x={50} y={50} rotate={-40}>
      <Stick />
      <Grip />
      <BigTip />
      <SmallTip />
    </Place>
  )
}
