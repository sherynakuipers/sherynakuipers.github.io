import { keyframes } from '@emotion/react'
import { styled } from '@mui/material/styles'

const fall = keyframes`
  from { transform: translateY(0); opacity: 1; }
  to { transform: translateY(90px); opacity: 0; }
`

const tilt = keyframes`
  from { transform: rotate(-3deg); }
  to { transform: rotate(4deg); }
`

export const Can = styled('g')(({ theme }) => ({
  fill: theme.vars.palette.garden.ink,
  transformOrigin: '20px 80px',
  '@media (prefers-reduced-motion: no-preference)': {
    animation: `${tilt} 3s ease-in-out infinite alternate`,
  },
}))

export const Handle = styled('path')(({ theme }) => ({
  fill: 'none',
  stroke: theme.vars.palette.garden.ink,
  strokeWidth: 9,
}))

export const Arm = styled('path')(({ theme }) => ({
  fill: theme.vars.palette.garden.skin,
}))

export const Shine = styled('path')(({ theme }) => ({
  stroke: theme.vars.palette.garden.cream,
  strokeWidth: 2,
  strokeLinecap: 'round',
}))

export const Drop = styled('path')(({ theme }) => ({
  stroke: theme.vars.palette.garden.cream,
  strokeWidth: 3,
  strokeLinecap: 'round',
  opacity: 0,
  '@media (prefers-reduced-motion: no-preference)': {
    animation: `${fall} 1.4s linear infinite`,
  },
}))
