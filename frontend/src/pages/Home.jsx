import Chapter from '../components/Chapter'
import ChapterPanel from '../components/ChapterPanel'
import Garden from '../components/garden/Garden'
import Hero from '../components/Hero'
import RoleList from '../components/RoleList'
import SoonChip from '../components/SoonChip'
import home from '../content/home.json'
import resume from '../content/resume.json'
import site from '../content/site.json'
import { Root, Story } from './Home.styles'

export default function Home() {
  return (
    <Root>
      <title>{site.name}</title>
      <Garden />
      <Story>
        <Hero />
        <Chapter to="/about" {...home.about} />
        <Chapter to="/resume" {...home.resume}>
          <RoleList roles={resume.work.slice(0, 3)} />
        </Chapter>
        <Chapter to="/github" {...home.github} />
        <ChapterPanel to="/contact" {...home.contact}>
          <SoonChip label={home.contact.badge} />
        </ChapterPanel>
      </Story>
    </Root>
  )
}
