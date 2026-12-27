import Page from '../components/Page'
import Certificates from '../components/resume/Certificates'
import TitledSection from '../components/TitledSection'
import SkillsGarden from '../components/resume/SkillsGarden'
import Timeline from '../components/resume/Timeline'
import resume from '../content/resume.json'

export default function Resume() {
  return (
    <Page title="Resume">
      <TitledSection title="Work experience">
        <Timeline items={resume.work} />
      </TitledSection>
      <TitledSection title="Education">
        <Timeline items={resume.education} />
      </TitledSection>
      <TitledSection title="Associations">
        <Timeline items={resume.associations} />
      </TitledSection>
      <TitledSection title="Certificates">
        <Certificates items={resume.certificates} />
      </TitledSection>
      <SkillsGarden />
    </Page>
  )
}
