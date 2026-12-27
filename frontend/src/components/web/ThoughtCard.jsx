import Typography from '@mui/material/Typography'
import { AnimatePresence, motion } from 'motion/react'
import AccentButton from '../AccentButton'
import { Card, Controls, Message, Text } from './ThoughtCard.styles'

const Fact = motion.div

const swap = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -12 },
  transition: { duration: 0.18 },
}

export default function ThoughtCard({ title, text, progress, action, onNext }) {
  return (
    <Card>
      <Message aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <Fact key={title} {...swap}>
            <Typography variant="h3" component="h2">
              {title}
            </Typography>
            <Text>{text}</Text>
          </Fact>
        </AnimatePresence>
      </Message>
      <Controls>
        <span>{progress}</span>
        <AccentButton onClick={onNext}>{action}</AccentButton>
      </Controls>
    </Card>
  )
}
