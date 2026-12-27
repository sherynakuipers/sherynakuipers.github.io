import { Bubble, Header, Picture, Text, Title } from './SpeechBubble.styles'
import { drawings } from './treasures'

const popUp = {
  initial: { opacity: 0, scale: 0.8 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.8 },
  transition: { duration: 0.18 },
}

export default function SpeechBubble({ treasure }) {
  const { id, label, text } = treasure
  const Drawing = drawings[id]

  return (
    <Bubble place={treasure} {...popUp}>
      <Header>
        <Picture viewBox="0 0 100 100" aria-hidden="true">
          <Drawing />
        </Picture>
        <Title>{label}</Title>
      </Header>
      <Text>{text}</Text>
    </Bubble>
  )
}
