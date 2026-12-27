import { useSprout } from '../../hooks/useSprout'
import LeafSprig from '../garden/LeafSprig'
import Plant from '../garden/Plant'
import { WORLD } from './movement'
import {
  Cave,
  Hills,
  Layer,
  Light,
  Rocks,
  Soil,
  Wall,
  Water,
  Wood,
} from './Scenery.styles'

const VIEW_BOX = `0 0 ${WORLD.width} ${WORLD.height}`
const OVERLAP = 50

const LEFT_BRANCH = 'M-40 380C240 300 480 440 780 350S1180 200 1380 270'
const RIGHT_BRANCH = 'M2440 260C2240 330 2080 240 1840 380'
const TRUNK = 'M640 380C600 480 620 600 560 740'
const GROUND = 'M0 740C300 690 560 760 900 730S1600 700 1900 740S2280 750 2400 720V800H0Z'

const vines = [
  { x: 80, size: 260 },
  { x: 620, size: 200 },
  { x: 1000, size: 320 },
  { x: 1500, size: 230 },
  { x: 2060, size: 300 },
]

const bushes = [
  { x: 20, size: 300 },
  { x: 440, size: 220 },
  { x: 820, size: 280 },
  { x: 1420, size: 240 },
  { x: 1700, size: 320 },
  { x: 2230, size: 280 },
]

export function Background() {
  const growth = useSprout()

  return (
    <Layer viewBox={VIEW_BOX} aria-hidden="true">
      <Wall>
        <rect {...WORLD} />
      </Wall>
      <Light>
        <circle cx="420" cy="120" r="110" />
      </Light>
      <Hills>
        <circle cx="560" cy="1040" r="560" />
        <circle cx="1420" cy="1120" r="620" />
        <circle cx="2200" cy="1040" r="540" />
      </Hills>
      <Wood>
        <path d={LEFT_BRANCH} />
        <path d={RIGHT_BRANCH} />
        <path d={TRUNK} />
      </Wood>
      <Rocks>
        <ellipse cx="1100" cy="750" rx="120" ry="145" />
        <ellipse cx="1240" cy="750" rx="130" ry="175" />
        <ellipse cx="1350" cy="750" rx="60" ry="70" />
        <ellipse cx="2080" cy="760" rx="195" ry="210" />
      </Rocks>
      <Cave cx="2080" cy="760" rx="90" ry="125" />
      <Plant x="1520" y="330" width="200" height="406" growth={growth} />
      <Soil>
        <path d={GROUND} />
      </Soil>
      <Water>
        <ellipse cx="760" cy="768" rx="170" ry="20" />
      </Water>
    </Layer>
  )
}

export function Foreground() {
  return (
    <Layer viewBox={VIEW_BOX} aria-hidden="true">
      {vines.map(({ x, size }) => (
        <g key={x} transform="scale(1 -1)">
          <LeafSprig x={x} y={OVERLAP - size} width={size * 0.6} height={size} />
        </g>
      ))}
      {bushes.map(({ x, size }) => (
        <LeafSprig
          key={x}
          x={x}
          y={WORLD.height + OVERLAP - size}
          width={size * 0.6}
          height={size}
        />
      ))}
    </Layer>
  )
}
