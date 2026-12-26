import {
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'motion/react'
import { useEffect, useRef } from 'react'
import { Dot, Line, Svg } from './Network.styles'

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

function moveNode(node, index, time, pointer) {
  const pull = 0.3 * Math.exp(-((distance(node, pointer) / 22) ** 2))
  return {
    x: node.x + Math.sin(time / 1800 + index) + (pointer.x - node.x) * pull,
    y: node.y + Math.cos(time / 2200 + index * 2) + (pointer.y - node.y) * pull,
  }
}

function NetworkLink({ positions, from, to }) {
  const x1 = useTransform(positions, (all) => all[from].x)
  const y1 = useTransform(positions, (all) => all[from].y)
  const x2 = useTransform(positions, (all) => all[to].x)
  const y2 = useTransform(positions, (all) => all[to].y)
  return <Line x1={x1} y1={y1} x2={x2} y2={y2} />
}

function NetworkNode({ positions, index }) {
  const cx = useTransform(positions, (all) => all[index].x)
  const cy = useTransform(positions, (all) => all[index].y)
  return <Dot cx={cx} cy={cy} />
}

export default function Network(props) {
  const ref = useRef(null)
  const target = useRef({ x: -100, y: -100 })
  const pointer = useRef({ x: -100, y: -100 })
  const positions = useMotionValue(nodes)
  const inView = useInView(ref)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const trackPointer = ({ clientX, clientY }) => {
      const box = ref.current.getBoundingClientRect()
      target.current = {
        x: ((clientX - box.left) / box.width) * 100,
        y: ((clientY - box.top) / box.height) * 100,
      }
    }
    window.addEventListener('pointermove', trackPointer)
    return () => window.removeEventListener('pointermove', trackPointer)
  }, [])

  useAnimationFrame((time) => {
    if (!inView || reducedMotion) return
    pointer.current = {
      x: pointer.current.x + (target.current.x - pointer.current.x) * 0.08,
      y: pointer.current.y + (target.current.y - pointer.current.y) * 0.08,
    }
    positions.set(
      nodes.map((node, index) => moveNode(node, index, time, pointer.current)),
    )
  })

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
