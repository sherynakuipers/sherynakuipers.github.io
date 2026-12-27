import { styled } from '@mui/material/styles'
import Typography from '@mui/material/Typography'
import { motion } from 'motion/react'

const STEM_WIDTH = 4

export const List = styled('ol')(({ theme }) => ({
  position: 'relative',
  display: 'grid',
  gap: theme.spacing(7),
  margin: 0,
  padding: theme.spacing(0, 0, 2),
  listStyle: 'none',
}))

const Line = styled(motion.div)({
  position: 'absolute',
  inset: '0 auto 0 0',
  width: STEM_WIDTH,
  borderRadius: STEM_WIDTH,
})

export const Track = styled(Line)(({ theme }) => ({
  backgroundColor: theme.vars.palette.divider,
}))

export const Stem = styled(Line)(({ theme }) => ({
  transformOrigin: 'top',
  backgroundColor: theme.vars.palette.primary.main,
}))

export const Item = styled('li')(({ theme }) => ({
  position: 'relative',
  paddingLeft: theme.spacing(10),
  [theme.breakpoints.down('sm')]: { paddingLeft: theme.spacing(7) },
}))

export const Leaf = styled(motion.svg)(({ theme }) => ({
  position: 'absolute',
  left: STEM_WIDTH / 2,
  top: -6,
  width: 52,
  fill: theme.vars.palette.garden.leaf,
  [theme.breakpoints.down('sm')]: { width: 40 },
}))

export const Place = styled(Typography)(({ theme }) => ({
  color: theme.vars.palette.primary.main,
  fontWeight: 700,
}))

export const Text = styled(Typography)(({ theme }) => ({
  maxWidth: '56ch',
  marginTop: theme.spacing(1.5),
}))
