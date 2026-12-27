import home from '../content/home.json'
import site from '../content/site.json'
import AnimatedName from './AnimatedName'
import ArrowLink from './ArrowLink'
import Network from './Network'
import OutlinedArrowLink from './OutlinedArrowLink'
import Reveal from './Reveal'
import { Actions, HeroPortrait, Root, Tagline, Visual } from './Hero.styles'

export default function Hero() {
  return (
    <Root>
      <div>
        <AnimatedName name={site.name} />
        <Reveal delay={0.4}>
          <Tagline>
            <strong>{site.title}.</strong> {home.tagline}
          </Tagline>
          <Actions>
            <ArrowLink to="/professional">About me</ArrowLink>
            <OutlinedArrowLink to="/resume">Resume</OutlinedArrowLink>
          </Actions>
        </Reveal>
      </div>
      <Visual>
        <Network />
        <HeroPortrait />
      </Visual>
    </Root>
  )
}
