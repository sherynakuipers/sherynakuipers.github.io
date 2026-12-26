import Typography from '@mui/material/Typography'
import { List, Period, Row } from './RoleList.styles'

export default function RoleList({ roles }) {
  return (
    <List>
      {roles.map(({ title, place, period }) => (
        <Row key={title}>
          <Typography variant="h3">{title}</Typography>
          <Typography>{place}</Typography>
          <Period>{period}</Period>
        </Row>
      ))}
    </List>
  )
}
