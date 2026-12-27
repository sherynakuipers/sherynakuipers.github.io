import { styled } from '@mui/material/styles'

const withColor = { shouldForwardProp: (prop) => prop !== 'color' }

const createFilled = (tag) =>
  styled(tag, withColor)(({ theme, color }) => ({
    fill: theme.vars.palette.treasure[color],
  }))

const createOutlined = (tag) =>
  styled(tag, withColor)(({ theme, color }) => ({
    fill: 'none',
    stroke: theme.vars.palette.treasure[color],
    strokeWidth: 4,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
  }))

export const Circle = createFilled('circle')
export const Ellipse = createFilled('ellipse')
export const Rect = createFilled('rect')
export const Polygon = createFilled('polygon')

export const Line = createOutlined('line')
export const Ring = createOutlined('circle')
export const Outline = createOutlined('polygon')

const Path = createOutlined('path')

export function Curve({ from, bend, to, ...props }) {
  return <Path d={`M ${from} Q ${bend} ${to}`} {...props} />
}

export function Place({ x, y, rotate = 0, scale = 1, children }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>{children}</g>
  )
}
