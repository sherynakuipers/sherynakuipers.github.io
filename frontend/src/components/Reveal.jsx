import { motion } from 'motion/react'

const Block = motion.div

export default function Reveal({ delay = 0, ...props }) {
  return (
    <Block
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay, ease: [0.2, 0.8, 0.2, 1] }}
      {...props}
    />
  )
}
