const CENTER = { x: 50, y: 50 }

const placeInRing = (index, count) => {
  const angle = (index / count) * 2 * Math.PI - Math.PI / 2
  const canAlternate = count % 2 === 0
  const reach = canAlternate && index % 2 ? 0.68 : 1
  return {
    x: 50 + 40 * reach * Math.cos(angle),
    y: 50 + 44 * reach * Math.sin(angle),
  }
}

const placeInColumns = (index, count) => {
  const row = Math.floor(index / 2)
  const rows = Math.ceil(count / 2)
  const isRight = index % 2
  const isLowerHalf = row >= rows / 2
  const step = 60 / (rows - 1)
  return {
    x: isRight ? 75 : 25,
    y: 5 + row * step + (isRight ? 3 : 0) + (isLowerHalf ? 27 : 0),
  }
}

const createLayout = (place) => (count) => [
  ...Array.from({ length: count }, (_, index) => place(index, count)),
  CENTER,
]

export const createRing = createLayout(placeInRing)
export const createColumns = createLayout(placeInColumns)

export const createLinks = (count) =>
  Array.from({ length: count }, (_, index) => [
    { from: index, to: (index + 1) % count },
    { from: index, to: count },
  ]).flat()
