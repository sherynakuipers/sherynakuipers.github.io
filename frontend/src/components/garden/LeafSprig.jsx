import { keyframes } from '@emotion/react'
import { styled } from '@mui/material/styles'
import { LEAF_PATH } from './leafPath'

const sway = keyframes`
  from { rotate: -4deg; }
  to { rotate: 4deg; }
`

const Sprig = styled('svg')(({ theme }) => ({
  fill: theme.vars.palette.garden.leaf,
  stroke: theme.vars.palette.garden.leaf,
  transformOrigin: 'bottom',
  overflow: 'visible',
}))

const Stem = styled('g')({
  transformBox: 'fill-box',
  transformOrigin: 'bottom',
  '@media (prefers-reduced-motion: no-preference)': {
    animation: `${sway} 4s ease-in-out infinite alternate`,
  },
})

const rows = [75, 115, 155]

export default function LeafSprig(props) {
  return (
    <Sprig viewBox="0 0 120 200" aria-hidden="true" {...props}>
      <Stem>
        <path d="M60 200V40" strokeWidth="3" />
        <path d={LEAF_PATH} transform="translate(60 50) rotate(-90)" />
        {rows.map((y) => (
          <g key={y}>
            <path d={LEAF_PATH} transform={`translate(60 ${y}) rotate(-35)`} />
            <path d={LEAF_PATH} transform={`translate(60 ${y}) scale(-1 1) rotate(-35)`} />
          </g>
        ))}
      </Stem>
    </Sprig>
  )
}
