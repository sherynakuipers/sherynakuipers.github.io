import ArrowLink from '../components/ArrowLink'
import ContactForm from '../components/contact/ContactForm'
import Page from '../components/Page'
import Reveal from '../components/Reveal'
import SoonChip from '../components/SoonChip'
import contact from '../content/contact.json'
import site from '../content/site.json'
import { Root, Text, Title } from './Contact.styles'

export default function Contact() {
  return (
    <Page title="Contact">
      <Root>
        <Reveal>
          <SoonChip label={contact.badge} />
          <Title variant="h2">{contact.title}</Title>
          <Text>{contact.text}</Text>
          {site.linkedInUrl && (
            <>
              <Text>{contact.alternative}</Text>
              <ArrowLink component="a" href={site.linkedInUrl}>
                {contact.linkedIn}
              </ArrowLink>
            </>
          )}
        </Reveal>
        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </Root>
    </Page>
  )
}
