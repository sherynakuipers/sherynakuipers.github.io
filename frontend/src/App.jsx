import CssBaseline from '@mui/material/CssBaseline'
import { ThemeProvider } from '@mui/material/styles'
import { MotionConfig } from 'motion/react'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Layout from './components/Layout'
import Home from './pages/Home'
import { theme } from './theme'

const lazyPage = (load) => async () => ({ Component: (await load()).default })

const router = createBrowserRouter([
  {
    Component: Layout,
    HydrateFallback: () => null,
    children: [
      { path: '/', Component: Home },
      { path: '/about', lazy: lazyPage(() => import('./pages/About')) },
      { path: '/resume', lazy: lazyPage(() => import('./pages/Resume')) },
      { path: '/github', lazy: lazyPage(() => import('./pages/GitHub')) },
      { path: '/contact', lazy: lazyPage(() => import('./pages/Contact')) },
      { path: '*', lazy: lazyPage(() => import('./pages/NotFound')) },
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
