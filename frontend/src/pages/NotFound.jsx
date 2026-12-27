import { useState } from 'react'
import ArrowLink from '../components/ArrowLink'
import Page from '../components/Page'
import notFound from '../content/notFound.json'
import { useSprout } from '../hooks/useSprout'
import {
  Actions,
  Message,
  PlantFrame,
  Root,
  SadPlant,
  WaterButton,
} from './NotFound.styles'

export default function NotFound() {
  const [isWatered, setIsWatered] = useState(false)
  const growth = useSprout()

  return (
    <Page title={notFound.title}>
      <Root>
        <PlantFrame>
          <SadPlant
            viewBox="20 40 160 260"
            growth={growth}
            leafCount={5}
            wilted={!isWatered}
          />
        </PlantFrame>
        <div>
          <Message aria-live="polite">
            {isWatered ? notFound.revived : notFound.wilted}
          </Message>
          <Actions>
            {!isWatered && (
              <WaterButton onClick={() => setIsWatered(true)}>{notFound.water}</WaterButton>
            )}
            <ArrowLink to="/">{notFound.home}</ArrowLink>
          </Actions>
        </div>
      </Root>
    </Page>
  )
}
