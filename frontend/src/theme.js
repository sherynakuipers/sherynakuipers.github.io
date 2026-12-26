import { createTheme } from '@mui/material/styles'

const heading = { fontFamily: '"League Spartan", sans-serif', fontWeight: 700 }

const garden = {
  leaf: '#a6bc6a',
  pot: '#dcba3f',
  ink: '#2e2e2e',
  skin: '#e79a80',
  cream: '#faf9f4',
}

export const theme = createTheme({
  cssVariables: { colorSchemeSelector: 'data' },
  colorSchemes: {
    light: {
      palette: {
        primary: { main: '#626c38' },
        background: { default: '#faf9f4', paper: '#ffffff' },
        text: { primary: '#2b3a1e', secondary: '#50592c' },
        divider: '#d9dbc8',
        garden: { ...garden, olive: '#626c38', shade: '#50592c', web: '#a5a69c' },
      },
    },
    dark: {
      palette: {
        primary: { main: '#a6bc6a' },
        background: { default: '#1a2014', paper: '#252d1b' },
        text: { primary: '#faf9f4', secondary: '#c9cfb4' },
        divider: '#3d4730',
        garden: { ...garden, olive: '#38411f', shade: '#2a3118', web: '#6f7a5a' },
      },
    },
  },
  shape: { borderRadius: 16 },
  typography: {
    fontFamily: '"DM Sans", sans-serif',
    h1: { ...heading, fontSize: 'clamp(2.75rem, 6vw, 4.5rem)', lineHeight: 1 },
    h2: { ...heading, fontSize: 'clamp(2rem, 4vw, 2.75rem)' },
    h3: { ...heading, fontSize: '1.4rem' },
    overline: { fontSize: '1rem', letterSpacing: '0.3em', lineHeight: 1.6 },
    button: { textTransform: 'none', fontWeight: 700 },
  },
})
