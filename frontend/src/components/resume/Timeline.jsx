import Typography from '@mui/material/Typography'
import { useReducedMotion, useScroll } from 'motion/react'
import { useRef } from 'react'
import { LEAF_PATH } from '../garden/leafPath'
import MutedText from '../MutedText'
import Reveal from '../Reveal'
import { Item, Leaf, List, Place, Stem, Text, Track } from './Timeline.styles'

const sprout = {
  initial: { scale: 0, originX: 0, originY: 1 },
  whileInView: { scale: 1 },
  viewport: { once: true, margin: '0px 0px -30% 0px' },
  transition: { type: 'spring', stiffness: 160, damping: 14 },
}

function TimelineItem({ title, place, period, text }) {
  return (
    <Item>
      <Leaf viewBox="0 0 48 40" aria-hidden="true" {...sprout}>
        <path d={LEAF_PATH} transform="translate(0 36) rotate(-35)" />
      </Leaf>
      <Reveal>
        {period && <MutedText>{period}</MutedText>}
        <Typography variant="h3">{title}</Typography>
        <Place>{place}</Place>
        {text && <Text>{text}</Text>}
      </Reveal>
    </Item>
  )
}

export default function Timeline({ items }) {
  const ref = useRef(null)
  const reducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 70%', 'end 70%'],
  })

  return (
    <List ref={ref}>
      <Track aria-hidden="true" />
      <Stem aria-hidden="true" style={{ scaleY: reducedMotion ? 1 : scrollYProgress }} />
      {items.map((item) => (
        <TimelineItem key={item.title} {...item} />
      ))}
    </List>
  )
}
