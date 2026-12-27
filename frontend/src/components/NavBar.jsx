import pages from '../content/pages.json'
import {
  ActivePill,
  Bar,
  HomeLink,
  Label,
  Links,
  Logo,
  PageLink,
} from './NavBar.styles'
import NavMenu from './NavMenu'
import ThemeToggle from './ThemeToggle'

function NavItem({ path, label, children }) {
  if (children) return <NavMenu label={label} pages={children} />

  return (
    <PageLink to={path}>
      {({ isActive }) => (
        <>
          {isActive && <ActivePill layoutId="active-page" />}
          <Label>{label}</Label>
        </>
      )}
    </PageLink>
  )
}

export default function NavBar() {
  return (
    <Bar>
      <HomeLink to="/" aria-label="Home">
        <Logo src="/leaf.svg" alt="" />
      </HomeLink>
      <Links>
        {pages.map((page) => (
          <NavItem key={page.path} {...page} />
        ))}
      </Links>
      <ThemeToggle />
    </Bar>
  )
}
