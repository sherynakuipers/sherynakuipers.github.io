import terrarium from '../../content/terrarium.json'
import facts from '../../content/web.json'
import { getDistance, keepInside } from './movement'

const REACH = 90
const NEARBY = 300

export const treasures = terrarium.treasures.map((treasure) => ({
  ...treasure,
  ...facts.find(({ id }) => id === treasure.id),
}))

const isWithin = (distance, position, treasure) =>
  getDistance(position, keepInside(treasure)) < distance

export const isNear = (position, treasure) => isWithin(NEARBY, position, treasure)

export const findTreasure = (position) =>
  treasures.find((treasure) => isWithin(REACH, position, treasure))
