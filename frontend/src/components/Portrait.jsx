import { styled } from '@mui/material/styles'
import portrait from '../assets/Self-Portrait.png'
import site from '../content/site.json'

const Frame = styled('div')(({ theme }) => ({
  position: 'relative',
  aspectRatio: '1 / 1.1',
  overflow: 'hidden',
  borderRadius: '0 0 50% 50% / 0 0 45.5% 45.5%',
  '&::before': {
    content: '""',
    position: 'absolute',
    inset: 'auto 0 0',
    aspectRatio: '1',
    borderRadius: '50%',
    backgroundColor: theme.vars.palette.garden.leaf,
  },
}))

const Image = styled('img')({
  position: 'absolute',
  bottom: 0,
  left: '-4%',
  width: '108%',
})

export default function Portrait(props) {
  return (
    <Frame {...props}>
      <Image src={portrait} alt={`Portrait of ${site.name}`} />
    </Frame>
  )
}
