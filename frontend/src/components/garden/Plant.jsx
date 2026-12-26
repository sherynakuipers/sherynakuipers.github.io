import { useTransform } from 'motion/react'
import { LEAF_PATH } from './leafPath'
import { Branch, LeafGroup, LeafShape, Pot, PotRim, Stem } from './Plant.styles'

const STEM_BOTTOM = 240
const STEM_HEIGHT = 200
const LEAF_COUNT = 8

function Leaf({ growth, index }) {
  const height = (index + 1) / LEAF_COUNT
  const isTip = index === LEAF_COUNT - 1
  const side = index % 2 ? -1 : 1
  const angle = isTip ? -90 : -35
  const y = STEM_BOTTOM - height * STEM_HEIGHT
  const start = height * 0.85
  const scale = useTransform(growth, [start, start + 0.15], [0, 1])

  return (
    <g transform={`translate(100 ${y}) scale(${side} 1) rotate(${angle})`}>
      <LeafGroup style={{ scale, originX: 0, originY: 0.5 }}>
        <Branch d="M0 0H18" />
        <LeafShape d={LEAF_PATH} transform="translate(12 0)" />
      </LeafGroup>
    </g>
  )
}

export default function Plant({ growth, ...props }) {
  const stemLength = useTransform(growth, [0, 0.85], [0, 1])

  return (
    <svg viewBox="20 -25 160 325" aria-hidden="true" {...props}>
      <Stem d="M100 240C94 180 106 110 100 40" style={{ pathLength: stemLength }} />
      {Array.from({ length: LEAF_COUNT }, (_, index) => (
        <Leaf key={index} growth={growth} index={index} />
      ))}
      <Pot d="M58 232H142V252H134L127 300H73L66 252H58Z" />
      <PotRim d="M68 253H132" />
    </svg>
  )
}
