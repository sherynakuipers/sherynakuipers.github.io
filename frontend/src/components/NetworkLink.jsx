import { styled } from '@mui/material/styles'
import { motion, useTransform } from 'motion/react'

const Line = styled(motion.line)(({ theme }) => ({
  stroke: theme.vars.palette.garden.web,
  strokeDasharray: '5 4',
  vectorEffect: 'non-scaling-stroke',
  opacity: 0.7,
}))

export default function NetworkLink({ positions, from, to }) {
  const x1 = useTransform(positions, (all) => all[from].x)
  const y1 = useTransform(positions, (all) => all[from].y)
  const x2 = useTransform(positions, (all) => all[to].x)
  const y2 = useTransform(positions, (all) => all[to].y)
  return <Line x1={x1} y1={y1} x2={x2} y2={y2} />
}
