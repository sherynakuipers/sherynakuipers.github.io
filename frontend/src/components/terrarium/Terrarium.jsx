import { AnimatePresence } from 'motion/react'
import { useState } from 'react'
import terrarium from '../../content/terrarium.json'
import { useGecko } from '../../hooks/useGecko'
import AccentButton from '../AccentButton'
import FactsLink from './FactsLink'
import { findTreasure, isNear, treasures } from './findTreasure'
import Gecko from './Gecko'
import { Background, Foreground } from './Scenery'
import SpeechBubble from './SpeechBubble'
import StartScreen from './StartScreen'
import { Canvas, StatusBar, World } from './Terrarium.styles'
import Treasure from './Treasure'

export default function Terrarium() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [found, setFound] = useState([])
  const [current, setCurrent] = useState(null)

  const collect = (position) => {
    const treasure = findTreasure(position)
    if (!treasure) {
      setCurrent((last) => (last && isNear(position, last) ? last : null))
      return
    }
    setCurrent(treasure)
    setFound((ids) => (ids.includes(treasure.id) ? ids : [...ids, treasure.id]))
  }

  const gecko = useGecko({ isPlaying, onMove: collect })
  const isComplete = found.length === treasures.length

  const play = () => {
    setIsPlaying(true)
    gecko.focus()
  }

  const playAgain = () => {
    setFound([])
    setCurrent(null)
    gecko.restart()
    gecko.focus()
  }

  const goToNext = () => {
    gecko.moveTo(treasures.find(({ id }) => !found.includes(id)))
    gecko.focus()
  }

  return (
    <>
      <Canvas
        role="application"
        aria-label={terrarium.label}
        tabIndex={isPlaying ? 0 : -1}
        {...gecko.canvasProps}
      >
        <World style={gecko.worldStyle} inert={!isPlaying}>
          <Background />
          {treasures.map((treasure, index) => (
            <Treasure
              key={treasure.id}
              treasure={treasure}
              number={index + 1}
              isFound={found.includes(treasure.id)}
              onSelect={gecko.moveTo}
              onLook={gecko.lookAt}
            />
          ))}
          <Foreground />
          <Gecko style={gecko.geckoStyle} isMoving={gecko.isMoving} />
          <div aria-live="polite">
            <AnimatePresence>
              {current && <SpeechBubble key={current.id} treasure={current} />}
            </AnimatePresence>
          </div>
        </World>
        {!isPlaying && <StartScreen onPlay={play} />}
      </Canvas>
      {isPlaying && (
        <StatusBar>
          <span>
            {isComplete ? terrarium.complete : `${found.length} / ${treasures.length}`}
          </span>
          <AccentButton onClick={isComplete ? playAgain : goToNext}>
            {isComplete ? terrarium.restart : terrarium.help}
          </AccentButton>
          <FactsLink />
        </StatusBar>
      )}
    </>
  )
}
