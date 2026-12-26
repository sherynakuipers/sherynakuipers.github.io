import CssBaseline from '@mui/material/CssBaseline'
import { styled, ThemeProvider } from '@mui/material/styles'
import Typography from '@mui/material/Typography'
import { theme } from './theme'

const Hero = styled('main')({
  minHeight: '100vh',
  display: 'grid',
  placeContent: 'center',
  textAlign: 'center',
})

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Hero>
        <Typography variant="h1">Sheryna Kuipers</Typography>
        <Typography variant="overline" color="textSecondary">
          Software Engineer
        </Typography>
      </Hero>
    </ThemeProvider>
  )
}
