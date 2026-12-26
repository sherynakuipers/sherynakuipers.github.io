import { styled } from '@mui/material/styles'
import Typography from '@mui/material/Typography'
import { motion } from 'motion/react'

const Line = styled('span')({
  display: 'block',
  overflow: 'hidden',
  paddingBottom: '0.18em',
  marginBottom: '-0.18em',
})

const Word = styled(motion.span)({ display: 'block' })

const slideUp = (index) => ({
  initial: { y: '110%' },
  animate: { y: 0 },
  transition: { duration: 0.9, delay: index * 0.12, ease: [0.2, 0.8, 0.2, 1] },
})

export default function AnimatedName({ name }) {
  return (
    <Typography variant="h1" aria-label={name}>
      {name.split(' ').map((word, index) => (
        <Line key={word} aria-hidden="true">
          <Word {...slideUp(index)}>{word}</Word>
        </Line>
      ))}
    </Typography>
  )
}
