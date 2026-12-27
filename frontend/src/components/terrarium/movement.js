export const WORLD = { width: 2400, height: 800 }
export const START = { x: 260, y: 560 }

const EDGE = 110
const FAR = 10000

const DIRECTIONS = {
  arrowup: { x: 0, y: -1 },
  w: { x: 0, y: -1 },
  arrowdown: { x: 0, y: 1 },
  s: { x: 0, y: 1 },
  arrowleft: { x: -1, y: 0 },
  a: { x: -1, y: 0 },
  arrowright: { x: 1, y: 0 },
  d: { x: 1, y: 0 },
}

const clamp = (value, min, max) => Math.min(Math.max(value, min), max)

export const isDirectionKey = (key) => key in DIRECTIONS

export const getDistance = (a, b) => Math.hypot(b.x - a.x, b.y - a.y)

export const keepInside = ({ x, y }) => ({
  x: clamp(x, EDGE, WORLD.width - EDGE),
  y: clamp(y, EDGE, WORLD.height - EDGE),
})

export const getKeyGoal = (position, keys) =>
  [...keys].reduce(
    (goal, key) => ({
      x: goal.x + DIRECTIONS[key].x * FAR,
      y: goal.y + DIRECTIONS[key].y * FAR,
    }),
    position,
  )

export function moveTowards(position, goal, maxDistance) {
  const distance = getDistance(position, goal)
  if (distance === 0) return position

  const part = Math.min(1, maxDistance / distance)
  return keepInside({
    x: position.x + (goal.x - position.x) * part,
    y: position.y + (goal.y - position.y) * part,
  })
}

export function turnTowards(angle, from, to, part) {
  const goal = (Math.atan2(to.y - from.y, to.x - from.x) * 180) / Math.PI
  const shortestTurn = ((((goal - angle) % 360) + 540) % 360) - 180
  return angle + shortestTurn * part
}

export const getCameraX = (geckoX, viewWidth, scale) =>
  clamp(viewWidth / 2 - geckoX * scale, viewWidth - WORLD.width * scale, 0)
