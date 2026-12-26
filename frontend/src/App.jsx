import CssBaseline from '@mui/material/CssBaseline'
import { ThemeProvider } from '@mui/material/styles'
import { MotionConfig } from 'motion/react'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Layout from './components/Layout'
import About from './pages/About'
import Contact from './pages/Contact'
import GitHub from './pages/GitHub'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import Resume from './pages/Resume'
import { theme } from './theme'

const router = createBrowserRouter([
  {
    Component: Layout,
    children: [
      { path: '/', Component: Home },
      { path: '/about', Component: About },
      { path: '/resume', Component: Resume },
      { path: '/github', Component: GitHub },
      { path: '/contact', Component: Contact },
      { path: '*', Component: NotFound },
    ],
  },
])

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <MotionConfig reducedMotion="user">
        <RouterProvider router={router} />
      </MotionConfig>
    </ThemeProvider>
  )
}
