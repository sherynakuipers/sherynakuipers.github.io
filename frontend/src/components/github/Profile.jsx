import Typography from '@mui/material/Typography'
import content from '../../content/github.json'
import ArrowLink from '../ArrowLink'
import MutedText from '../MutedText'
import { Avatar, Bio, Root } from './Profile.styles'

export default function Profile({ username, name, bio, avatarUrl, url, repoCount }) {
  return (
    <Root>
      <Avatar src={avatarUrl} alt="" />
      <div>
        <Typography variant="h2">{name ?? username}</Typography>
        <MutedText>
          @{username}, {repoCount} public repositories
        </MutedText>
        {bio && <Bio>{bio}</Bio>}
        <ArrowLink component="a" href={url}>
          {content.profileLink}
        </ArrowLink>
      </div>
    </Root>
  )
}
