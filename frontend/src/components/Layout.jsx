import { styled } from '@mui/material/styles'
import { motion } from 'motion/react'
import { Outlet, ScrollRestoration, useLocation } from 'react-router'
import Footer from './Footer'
import NavBar from './NavBar'

const Root = styled('div')({
  minHeight: '100vh',
  display: 'flex',
  flexDirection: 'column',
})

const Main = styled(motion.main)({ flex: 1 })

const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.3 },
}

// Every full page load has the key 'default', so those are stored per page.
const getScrollKey = ({ key, pathname }) => (key === 'default' ? pathname : key)

export default function Layout() {
  const { pathname } = useLocation()

  return (
    <Root>
      <NavBar />
      <Main key={pathname} {...fadeIn}>
        <Outlet />
      </Main>
      <Footer />
      <ScrollRestoration getKey={getScrollKey} />
    </Root>
  )
}
