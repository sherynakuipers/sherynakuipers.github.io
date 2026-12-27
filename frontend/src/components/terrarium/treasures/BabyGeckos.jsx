import GeckoBody from '../GeckoBody'
import { Place } from './shapes'

const babies = [
  { name: 'top left', x: 0, y: 12, rotate: -12 },
  { name: 'top right', x: 50, y: 4, rotate: 10 },
  { name: 'bottom left', x: 2, y: 54, rotate: 12 },
  { name: 'bottom right', x: 50, y: 62, rotate: -14 },
]

export default function BabyGeckos() {
  return babies.map(({ name, ...place }) => (
    <Place key={name} scale={0.25} {...place}>
      <GeckoBody />
    </Place>
  ))
}
