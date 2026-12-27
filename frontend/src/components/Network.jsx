import { styled } from '@mui/material/styles'
import { motion, useTransform } from 'motion/react'
import { useDriftingNodes } from '../hooks/useDriftingNodes'
import NetworkLink from './NetworkLink'

const NODE_COUNT = 40
const MAX_LINK_LENGTH = 19
const GOLDEN_ANGLE = 2.4

const nodes = Array.from({ length: NODE_COUNT }, (_, index) => {
  const radius = 48 * Math.sqrt((index + 0.5) / NODE_COUNT)
  const angle = index * GOLDEN_ANGLE
  return { x: 50 + radius * Math.cos(angle), y: 50 + radius * Math.sin(angle) }
})

const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y)

const links = nodes.flatMap((node, from) =>
  nodes
    .map((other, to) => ({ from, to, length: distance(node, other) }))
    .filter(({ to, length }) => from < to && length < MAX_LINK_LENGTH),
)

const Svg = styled('svg')({ width: '100%', overflow: 'visible' })

const Dot = styled(motion.circle)(({ theme }) => ({
  r: 0.8,
  fill: theme.vars.palette.garden.web,
  '&:nth-of-type(3n + 1)': { r: 1.2 },
}))

function NetworkNode({ positions, index }) {
  const cx = useTransform(positions, (all) => all[index].x)
  const cy = useTransform(positions, (all) => all[index].y)
  return <Dot cx={cx} cy={cy} />
}

export default function Network(props) {
  const { ref, positions } = useDriftingNodes(nodes)

  return (
    <Svg ref={ref} viewBox="0 0 100 100" aria-hidden="true" {...props}>
      {links.map(({ from, to }) => (
        <NetworkLink key={`${from}-${to}`} positions={positions} from={from} to={to} />
      ))}
      {nodes.map((_, index) => (
        <NetworkNode key={index} positions={positions} index={index} />
      ))}
    </Svg>
  )
}
