import { styled } from '@mui/material/styles'
import Plant from '../garden/Plant'

export const Root = styled('section')(({ theme }) => ({
  padding: theme.spacing(7),
  borderRadius: 32,
  color: theme.vars.palette.garden.cream,
  backgroundColor: theme.vars.palette.garden.olive,
  [theme.breakpoints.down('md')]: { padding: theme.spacing(4, 3) },
}))

export const Beds = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
  gap: theme.spacing(6),
}))

export const SkillPlant = styled(Plant)(({ theme }) => ({
  display: 'block',
  height: 300,
  marginBottom: theme.spacing(3),
}))

export const SkillList = styled('ul')(({ theme }) => ({
  margin: theme.spacing(1.5, 0, 0),
  padding: 0,
  listStyle: 'none',
}))

export const Skill = styled('li')(({ theme }) => ({
  padding: theme.spacing(1, 0),
  borderTop: `1px solid ${theme.vars.palette.garden.leaf}`,
  transition: 'padding 200ms',
  '&[data-active="true"]': { paddingLeft: theme.spacing(1.5) },
}))
