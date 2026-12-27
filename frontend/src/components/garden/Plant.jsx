import { useTransform } from 'motion/react'
import { LEAF_PATH } from './leafPath'
import { Branch, LeafGroup, LeafShape, Pot, PotRim, Stem } from './Plant.styles'

const STEM_BOTTOM = 240
const LEAF_SPACING = 25
const DROOP_ANGLE = 95

function Leaf({ growth, index, count, active, wilted, onHover }) {
  const isTip = index === count - 1
  const side = index % 2 ? -1 : 1
  const angle = isTip ? -90 : -35
  const y = STEM_BOTTOM - (index + 1) * LEAF_SPACING
  const start = ((index + 1) / count) * 0.85
  const scale = useTransform(growth, [start, start + 0.15], [0, 1])

  return (
    <g
      transform={`translate(100 ${y}) scale(${side} 1) rotate(${angle})`}
      onPointerEnter={() => onHover?.(index)}
      onPointerLeave={() => onHover?.(null)}
    >
      <LeafGroup
        style={{ scale, originX: 0, originY: 0.5 }}
        initial={false}
        animate={{ rotate: wilted ? DROOP_ANGLE : 0 }}
      >
        <Branch d="M0 0H18" />
        <LeafShape
          d={LEAF_PATH}
          transform="translate(12 0)"
          data-active={active}
          data-wilted={wilted}
        />
      </LeafGroup>
    </g>
  )
}

function createStemPath(leafCount) {
  const height = leafCount * LEAF_SPACING
  const y = (part) => STEM_BOTTOM - height * part
  return `M100 ${y(0)}C94 ${y(0.3)} 106 ${y(0.65)} 100 ${y(1)}`
}

export default function Plant({
  growth,
  leafCount = 8,
  activeLeaf,
  onLeafHover,
  wilted = false,
  ...props
}) {
  const stemLength = useTransform(growth, [0, 0.85], [0, 1])

  return (
    <svg viewBox="20 -25 160 325" aria-hidden="true" {...props}>
      <Stem d={createStemPath(leafCount)} style={{ pathLength: stemLength }} />
      {Array.from({ length: leafCount }, (_, index) => (
        <Leaf
          key={index}
          growth={growth}
          index={index}
          count={leafCount}
          active={index === activeLeaf}
          wilted={wilted}
          onHover={onLeafHover}
        />
      ))}
      <Pot d="M58 232H142V252H134L127 300H73L66 252H58Z" />
      <PotRim d="M68 253H132" />
    </svg>
  )
}
