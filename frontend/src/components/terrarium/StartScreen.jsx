import PlayArrow from '@mui/icons-material/PlayArrow'
import Typography from '@mui/material/Typography'
import terrarium from '../../content/terrarium.json'
import FactsLink from './FactsLink'
import { Card, Choices, Overlay, PlayButton } from './StartScreen.styles'

export default function StartScreen({ onPlay }) {
  const { title, text, play } = terrarium.start

  return (
    <Overlay>
      <Card>
        <Typography variant="h3" component="h2">
          {title}
        </Typography>
        <Typography>{text}</Typography>
        <Choices>
          <PlayButton startIcon={<PlayArrow />} onClick={onPlay}>
            {play}
          </PlayButton>
          <FactsLink />
        </Choices>
      </Card>
    </Overlay>
  )
}
