import Page from '../components/Page'
import Certificates from '../components/resume/Certificates'
import ResumeSection from '../components/resume/ResumeSection'
import SkillsGarden from '../components/resume/SkillsGarden'
import Timeline from '../components/resume/Timeline'
import resume from '../content/resume.json'

export default function Resume() {
  return (
    <Page title="Resume">
      <ResumeSection title="Work experience">
        <Timeline items={resume.work} />
      </ResumeSection>
      <ResumeSection title="Education">
        <Timeline items={resume.education} />
      </ResumeSection>
      <ResumeSection title="Associations">
        <Timeline items={resume.associations} />
      </ResumeSection>
      <ResumeSection title="Certificates">
        <Certificates items={resume.certificates} />
      </ResumeSection>
      <SkillsGarden />
    </Page>
  )
}
