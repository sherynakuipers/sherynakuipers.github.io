import Typography from '@mui/material/Typography'
import { AnimatePresence } from 'motion/react'
import { Card, Controls, Message, NextButton, Text } from './ThoughtCard.styles'

const swap = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 },
  transition: { duration: 0.18 },
}

export default function ThoughtCard({ title, text, progress, action, onNext }) {
  return (
    <Card>
      <AnimatePresence mode="wait" initial={false}>
        <Message key={title} aria-live="polite" {...swap}>
          <Typography variant="h3">{title}</Typography>
          <Text>{text}</Text>
        </Message>
      </AnimatePresence>
      <Controls>
        <span>{progress}</span>
        <NextButton onClick={onNext}>{action}</NextButton>
      </Controls>
    </Card>
  )
}
