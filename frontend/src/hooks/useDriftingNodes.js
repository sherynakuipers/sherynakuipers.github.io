import {
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
} from 'motion/react'
import { useEffect, useRef } from 'react'

const OUTSIDE = { x: -100, y: -100 }
const PULL_RADIUS = 22
const PULL_STRENGTH = 0.3
const FOLLOW_SPEED = 0.08

const distance = (a, b) => Math.hypot(a.x - b.x, a.y - b.y)

const follow = (from, to) => ({
  x: from.x + (to.x - from.x) * FOLLOW_SPEED,
  y: from.y + (to.y - from.y) * FOLLOW_SPEED,
})

function moveNode(node, index, time, pointer) {
  const closeness = Math.exp(-((distance(node, pointer) / PULL_RADIUS) ** 2))
  const pull = PULL_STRENGTH * closeness
  return {
    x: node.x + Math.sin(time / 1800 + index) + (pointer.x - node.x) * pull,
    y: node.y + Math.cos(time / 2200 + index * 2) + (pointer.y - node.y) * pull,
  }
}

// Node coordinates are percentages of the element that `ref` is attached to.
export function useDriftingNodes(nodes) {
  const ref = useRef(null)
  const target = useRef(OUTSIDE)
  const pointer = useRef(OUTSIDE)
  const positions = useMotionValue(nodes)
  const inView = useInView(ref)
  const reducedMotion = useReducedMotion()

  useEffect(() => positions.set(nodes), [positions, nodes])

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
    pointer.current = follow(pointer.current, target.current)
    positions.set(
      nodes.map((node, index) => moveNode(node, index, time, pointer.current)),
    )
  })

  return { ref, positions }
}
