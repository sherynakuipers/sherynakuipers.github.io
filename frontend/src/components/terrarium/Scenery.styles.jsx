import { styled } from '@mui/material/styles'

const createShape = (color) =>
  styled('g')(({ theme }) => ({ fill: theme.vars.palette.terrarium[color] }))

export const Layer = styled('svg')({
  position: 'absolute',
  inset: 0,
  width: '100%',
  height: '100%',
  pointerEvents: 'none',
})

export const Wall = createShape('wall')
export const Light = createShape('light')
export const Hills = createShape('hill')
export const Rocks = createShape('rock')
export const Soil = createShape('soil')
export const Water = createShape('water')

export const Wood = styled('g')(({ theme }) => ({
  fill: 'none',
  stroke: theme.vars.palette.terrarium.wood,
  strokeWidth: 48,
  strokeLinecap: 'round',
}))

export const Cave = styled('ellipse')(({ theme }) => ({
  fill: theme.vars.palette.garden.ink,
}))
