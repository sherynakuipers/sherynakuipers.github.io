import { Root } from './Gecko.styles'
import GeckoBody from './GeckoBody'

export default function Gecko({ isMoving, ...props }) {
  return (
    <Root viewBox="0 0 200 120" aria-hidden="true" data-moving={isMoving} {...props}>
      <GeckoBody />
    </Root>
  )
}
