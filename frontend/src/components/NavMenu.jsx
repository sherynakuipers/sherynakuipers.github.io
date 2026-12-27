import { useState } from 'react'
import { Link, useLocation } from 'react-router'
import { ActivePill, Label, MenuButton } from './NavBar.styles'
import { Arrow, PageItem, PageMenu } from './NavMenu.styles'

export default function NavMenu({ label, pages }) {
  const [anchor, setAnchor] = useState(null)
  const { pathname } = useLocation()
  const isActive = pages.some(({ path }) => path === pathname)
  const isOpen = Boolean(anchor)
  const close = () => setAnchor(null)

  return (
    <>
      <MenuButton
        type="button"
        className={isActive ? 'active' : undefined}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        onClick={(event) => setAnchor(event.currentTarget)}
      >
        {isActive && <ActivePill layoutId="active-page" />}
        <Label>{label}</Label>
        <Arrow />
      </MenuButton>
      <PageMenu anchorEl={anchor} open={isOpen} onClose={close} disableScrollLock>
        {pages.map(({ path, label: pageLabel }) => (
          <PageItem
            key={path}
            component={Link}
            to={path}
            selected={path === pathname}
            onClick={close}
          >
            {pageLabel}
          </PageItem>
        ))}
      </PageMenu>
    </>
  )
}
