import { styled } from '@mui/material/styles'
import Typography from '@mui/material/Typography'
import content from '../../content/github.json'
import site from '../../content/site.json'
import ArrowLink from '../ArrowLink'

const Message = styled(Typography)(({ theme }) => ({
  maxWidth: '48ch',
  marginBottom: theme.spacing(3),
  fontSize: '1.25rem',
}))

export default function LoadError() {
  return (
    <div role="alert">
      <Message>{content.error}</Message>
      <ArrowLink component="a" href={site.githubUrl}>
        {content.profileLink}
      </ArrowLink>
    </div>
  )
}
