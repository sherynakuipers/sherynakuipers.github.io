import Button from '@mui/material/Button'
import { styled } from '@mui/material/styles'
import TextField from '@mui/material/TextField'
import contact from '../../content/contact.json'

const Form = styled('form')(({ theme }) => ({
  display: 'grid',
  justifyItems: 'start',
  gap: theme.spacing(3),
  padding: theme.spacing(5),
  borderRadius: 32,
  border: `1px solid ${theme.vars.palette.divider}`,
  backgroundColor: theme.vars.palette.background.paper,
  [theme.breakpoints.down('sm')]: { padding: theme.spacing(3) },
}))

export default function ContactForm() {
  return (
    <Form aria-label={contact.title}>
      {contact.fields.map((field) => (
        <TextField key={field.name} disabled fullWidth {...field} />
      ))}
      <Button type="submit" variant="contained" disabled>
        {contact.submit}
      </Button>
    </Form>
  )
}
