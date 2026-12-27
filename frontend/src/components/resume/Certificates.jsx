import { styled } from '@mui/material/styles'
import Typography from '@mui/material/Typography'
import MutedText from '../MutedText'
import Reveal from '../Reveal'

const Grid = styled('div')(({ theme }) => ({
  display: 'grid',
  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  gap: theme.spacing(2),
  [theme.breakpoints.down('sm')]: { gridTemplateColumns: 'minmax(0, 1fr)' },
}))

const Card = styled(Reveal)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  gap: theme.spacing(3),
  padding: theme.spacing(3),
  borderRadius: 24,
  border: `1px solid ${theme.vars.palette.divider}`,
  backgroundColor: theme.vars.palette.background.paper,
}))

export default function Certificates({ items }) {
  return (
    <Grid>
      {items.map(({ title, place, period }, index) => (
        <Card key={title} delay={index * 0.08}>
          <Typography variant="h3">{title}</Typography>
          <MutedText>
            {place}, {period}
          </MutedText>
        </Card>
      ))}
    </Grid>
  )
}
