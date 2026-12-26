import GitHubIcon from '@mui/icons-material/GitHub'
import LinkedInIcon from '@mui/icons-material/LinkedIn'
import IconButton from '@mui/material/IconButton'
import { styled } from '@mui/material/styles'
import site from '../content/site.json'

const Bar = styled('footer')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: theme.spacing(2, 3),
  color: theme.vars.palette.garden.cream,
  backgroundColor: theme.vars.palette.garden.olive,
}))

const SocialLink = styled(IconButton)({ color: 'inherit' })

const links = [
  { label: 'GitHub', url: site.githubUrl, icon: <GitHubIcon /> },
  { label: 'LinkedIn', url: site.linkedInUrl, icon: <LinkedInIcon /> },
].filter(({ url }) => url)

export default function Footer() {
  return (
    <Bar>
      <span>{site.name}</span>
      <div>
        {links.map(({ label, url, icon }) => (
          <SocialLink key={label} href={url} aria-label={label}>
            {icon}
          </SocialLink>
        ))}
      </div>
    </Bar>
  )
}
