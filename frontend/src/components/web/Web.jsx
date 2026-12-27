import useMediaQuery from '@mui/material/useMediaQuery'
import { useState } from 'react'
import personal from '../../content/personal.json'
import thoughts from '../../content/web.json'
import { useDriftingNodes } from '../../hooks/useDriftingNodes'
import NetworkLink from '../NetworkLink'
import ThoughtCard from './ThoughtCard'
import { Canvas, Center, Links, Root } from './Web.styles'
import { createColumns, createLinks, createRing } from './webLayout'
import WebNode from './WebNode'

const ring = createRing(thoughts.length)
const columns = createColumns(thoughts.length)
const links = createLinks(thoughts.length)
const intro = { label: personal.web.title, text: personal.web.hint }

export default function Web() {
  const isPhone = useMediaQuery((theme) => theme.breakpoints.down('sm'))
  const { ref, positions } = useDriftingNodes(isPhone ? columns : ring)
  const [selected, setSelected] = useState(null)
  const [discovered, setDiscovered] = useState([])

  const current = thoughts[selected] ?? intro
  const isComplete = discovered.length === thoughts.length

  const select = (index) => {
    setSelected(index)
    setDiscovered((seen) => (seen.includes(index) ? seen : [...seen, index]))
  }

  const selectRandom = () => {
    const others = thoughts.map((_, index) => index).filter((index) => index !== selected)
    const unseen = others.filter((index) => !discovered.includes(index))
    const options = unseen.length ? unseen : others
    select(options[Math.floor(Math.random() * options.length)])
  }

  return (
    <Root>
      <Canvas ref={ref}>
        <Links viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {links.map(({ from, to }) => (
            <NetworkLink key={`${from}-${to}`} positions={positions} from={from} to={to} />
          ))}
        </Links>
        <Center />
        {thoughts.map(({ label }, index) => (
          <WebNode
            key={label}
            label={label}
            index={index}
            positions={positions}
            selected={index === selected}
            discovered={discovered.includes(index)}
            onSelect={select}
          />
        ))}
      </Canvas>
      <ThoughtCard
        title={current.label}
        text={current.text}
        progress={
          isComplete ? personal.web.complete : `${discovered.length} / ${thoughts.length}`
        }
        action={personal.web.next}
        onNext={selectRandom}
      />
    </Root>
  )
}
