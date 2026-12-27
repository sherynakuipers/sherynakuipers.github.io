import { styled } from '@mui/material/styles'
import terrarium from '../../content/terrarium.json'
import { drawings } from './treasures'

const SIZE = 160

const Spot = styled('button', {
  shouldForwardProp: (prop) => prop !== 'x' && prop !== 'y',
})(({ theme, x, y }) => ({
  position: 'absolute',
  left: x - SIZE / 2,
  top: y - SIZE / 2,
  width: SIZE,
  height: SIZE,
  padding: 20,
  border: 0,
  borderRadius: '50%',
  backgroundColor: 'transparent',
  cursor: 'pointer',
  '& svg': { overflow: 'visible' },
  transition: 'background-color 300ms',
  '&[data-found="true"]': {
    zIndex: 1,
    backgroundColor: theme.vars.palette.terrarium.light,
  },
}))

export default function Treasure({ treasure, number, isFound, onSelect, onLook }) {
  const { id, label, x, y } = treasure
  const Drawing = drawings[id]

  const select = (event) => {
    event.stopPropagation()
    onSelect(treasure)
  }

  return (
    <Spot
      x={x}
      y={y}
      aria-label={isFound ? label : `${terrarium.hidden} ${number}`}
      data-found={isFound}
      onClick={select}
      onFocus={() => onLook(treasure)}
      onBlur={() => onLook(null)}
    >
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <Drawing />
      </svg>
    </Spot>
  )
}
