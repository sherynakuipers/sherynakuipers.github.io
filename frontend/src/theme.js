import { createTheme } from '@mui/material/styles'

const heading = { fontFamily: '"League Spartan", sans-serif', fontWeight: 700 }

const garden = {
  leaf: '#a6bc6a',
  wilted: '#b8a468',
  pot: '#dcba3f',
  ink: '#2e2e2e',
  skin: '#e79a80',
  cream: '#faf9f4',
}

const treasure = {
  orange: '#d9822b',
  red: '#c4553b',
  blue: '#4f8aa8',
  sky: '#cfe3e6',
  green: '#5f8f35',
  yellow: garden.pot,
  grey: '#a5a69c',
  cream: garden.cream,
  ink: garden.ink,
}

const focusRing = {
  outline: `3px solid ${garden.cream}`,
  boxShadow: `0 0 0 6px ${garden.ink}`,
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
        terrarium: {
          wall: '#e6ebcf',
          hill: '#c9d3a0',
          light: '#f5e6a3',
          soil: '#8a6f4d',
          wood: '#6f5638',
          rock: '#a5a69c',
          water: '#9cc3bd',
        },
        treasure,
      },
    },
    dark: {
      palette: {
        primary: { main: '#a6bc6a' },
        background: { default: '#1a2014', paper: '#252d1b' },
        text: { primary: '#faf9f4', secondary: '#c9cfb4' },
        divider: '#3d4730',
        garden: {
          ...garden,
          ink: '#0f130b',
          olive: '#414b25',
          shade: '#323a1b',
          web: '#6f7a5a',
        },
        terrarium: {
          wall: '#20281a',
          hill: '#2f3a21',
          light: '#4a5535',
          soil: '#4a3b29',
          wood: '#5a4630',
          rock: '#5d6355',
          water: '#3f5f5c',
        },
        treasure,
      },
    },
  },
  shape: { borderRadius: 16 },
  typography: {
    fontFamily: '"DM Sans", sans-serif',
    h1: {
      ...heading,
      fontSize: 'clamp(3.25rem, 7.5vw, 7rem)',
      lineHeight: 0.95,
      letterSpacing: '-0.03em',
    },
    h2: {
      ...heading,
      fontSize: 'clamp(2.25rem, 4.5vw, 4rem)',
      lineHeight: 1,
      letterSpacing: '-0.02em',
    },
    h3: { ...heading, fontSize: '1.4rem' },
    overline: { fontSize: '1rem', letterSpacing: '0.3em', lineHeight: 1.6 },
    button: { textTransform: 'none', fontWeight: 700, fontSize: '1rem' },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: { scrollPaddingTop: 96 },
        ':focus-visible': focusRing,
      },
    },
    MuiButtonBase: {
      styleOverrides: { root: { '&&.Mui-focusVisible': focusRing } },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: { root: { borderRadius: 999, padding: '10px 24px' } },
    },
  },
})
