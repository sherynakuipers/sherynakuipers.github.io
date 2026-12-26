import pages from '../content/pages.json'
import ThemeToggle from './ThemeToggle'
import { ActivePill, Bar, HomeLink, Label, Links, Logo, PageLink } from './NavBar.styles'

export default function NavBar() {
  return (
    <Bar>
      <HomeLink to="/" aria-label="Home">
        <Logo src="/leaf.svg" alt="" />
      </HomeLink>
      <Links>
        {pages.map(({ path, label }) => (
          <PageLink key={path} to={path}>
            {({ isActive }) => (
              <>
                {isActive && <ActivePill layoutId="active-page" />}
                <Label>{label}</Label>
              </>
            )}
          </PageLink>
        ))}
      </Links>
      <ThemeToggle />
    </Bar>
  )
}
