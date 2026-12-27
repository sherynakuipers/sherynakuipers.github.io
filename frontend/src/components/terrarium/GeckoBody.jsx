import { Bands, Body, Leg, Shine, Spots, Tail } from './Gecko.styles'

const LEG = 'M0 0L14 -24'
const TOES = 'M14 -24L30 -28M14 -24L22 -38M14 -24L8 -38'
const TAIL = 'M86 44C56 42 40 66 2 58C32 80 58 78 86 76Z'
const TAIL_BANDS = 'M66 49L64 73M50 56L48 73M35 61L34 71'
const HEAD = 'M132 46C150 34 180 36 192 52C197 58 197 62 192 68C180 84 150 86 132 74Z'

const hips = [
  'translate(128 48)',
  'translate(128 72) scale(1 -1)',
  'translate(86 48) scale(-1 1)',
  'translate(86 72) scale(-1 -1)',
]

const spots = [
  [84, 54, 4],
  [96, 66, 5],
  [102, 50, 4],
  [114, 60, 5],
  [124, 68, 4],
  [126, 52, 4],
  [156, 52, 3],
  [158, 67, 3],
]

export default function GeckoBody() {
  return (
    <Body>
      {hips.map((hip) => (
        <g key={hip} transform={hip}>
          <Leg>
            <path d={LEG} />
            <path d={TOES} />
          </Leg>
        </g>
      ))}
      <Tail>
        <path d={TAIL} />
        <Bands d={TAIL_BANDS} />
      </Tail>
      <ellipse cx="106" cy="60" rx="38" ry="20" />
      <path d={HEAD} />
      <Spots>
        {spots.map(([cx, cy, r]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} />
        ))}
        <circle cx="172" cy="43" r="8" />
        <circle cx="172" cy="77" r="8" />
      </Spots>
      <Shine>
        <circle cx="175" cy="41" r="2.5" />
        <circle cx="175" cy="75" r="2.5" />
      </Shine>
    </Body>
  )
}
