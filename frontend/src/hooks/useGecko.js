import { useAnimationFrame, useMotionValue, useReducedMotion } from 'motion/react'
import { useRef, useState } from 'react'
import {
  getCameraX,
  getKeyGoal,
  isDirectionKey,
  keepInside,
  moveTowards,
  START,
  turnTowards,
  WORLD,
} from '../components/terrarium/movement'

const SPEED = 0.45
const TURN_TIME = 70
const CAMERA_TIME = 180
const MAX_FRAME = 50

const ease = (delta, duration) => 1 - Math.exp(-delta / duration)

export function useGecko({ isPlaying, onMove }) {
  const canvasRef = useRef(null)
  const keys = useRef(new Set())
  const target = useRef(null)
  const viewpoint = useRef(null)
  const x = useMotionValue(START.x)
  const y = useMotionValue(START.y)
  const rotate = useMotionValue(0)
  const cameraX = useMotionValue(0)
  const scale = useMotionValue(0)
  const reducedMotion = useReducedMotion()
  const [isMoving, setIsMoving] = useState(false)

  const moveTo = (goal) => {
    target.current = keepInside(goal)
  }

  const lookAt = (place) => {
    viewpoint.current = place
  }

  const focus = () => canvasRef.current.focus()

  const restart = () => {
    target.current = null
    x.set(START.x)
    y.set(START.y)
    rotate.set(0)
  }

  const moveGecko = (delta) => {
    const position = { x: x.get(), y: y.get() }
    const goal = keys.current.size ? getKeyGoal(position, keys.current) : target.current
    const next = goal ? moveTowards(position, goal, SPEED * delta) : position
    const hasMoved = next.x !== position.x || next.y !== position.y

    if (hasMoved) {
      x.set(next.x)
      y.set(next.y)
      rotate.set(turnTowards(rotate.get(), position, next, ease(delta, TURN_TIME)))
      lookAt(null)
      onMove(next)
    }
    setIsMoving(hasMoved)
  }

  const moveCamera = (delta) => {
    const { clientWidth, clientHeight } = canvasRef.current
    scale.set(clientHeight / WORLD.height)
    const centerX = viewpoint.current?.x ?? x.get()
    const goal = getCameraX(centerX, clientWidth, scale.get())
    const part = reducedMotion ? 1 : ease(delta, CAMERA_TIME)
    cameraX.set(cameraX.get() + (goal - cameraX.get()) * part)
  }

  useAnimationFrame((_, frameTime) => {
    const delta = Math.min(frameTime, MAX_FRAME)
    moveGecko(delta)
    moveCamera(delta)
  })

  const onKeyDown = (event) => {
    if (!isPlaying) return
    const key = event.key.toLowerCase()
    const hasModifier = event.ctrlKey || event.metaKey || event.altKey
    if (!isDirectionKey(key) || hasModifier) return
    event.preventDefault()
    target.current = null
    keys.current.add(key)
  }

  const onKeyUp = (event) => keys.current.delete(event.key.toLowerCase())

  const onBlur = () => keys.current.clear()

  const onClick = (event) => {
    if (!isPlaying) return
    const { left, top } = canvasRef.current.getBoundingClientRect()
    moveTo({
      x: (event.clientX - left - cameraX.get()) / scale.get(),
      y: (event.clientY - top) / scale.get(),
    })
  }

  return {
    canvasProps: { ref: canvasRef, onKeyDown, onKeyUp, onBlur, onClick },
    worldStyle: { x: cameraX, scale },
    geckoStyle: { x, y, rotate },
    isMoving,
    moveTo,
    lookAt,
    focus,
    restart,
  }
}
