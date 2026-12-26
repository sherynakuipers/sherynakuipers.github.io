import { alpha, styled } from '@mui/material/styles'
import { motion } from 'motion/react'
import { Link, NavLink } from 'react-router'

export const Bar = styled('header')(({ theme }) => ({
  position: 'fixed',
  top: theme.spacing(2),
  right: theme.spacing(3),
  zIndex: theme.zIndex.appBar,
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
  padding: theme.spacing(0.75),
  borderRadius: 999,
  border: `1px solid ${theme.vars.palette.divider}`,
  backgroundColor: alpha('#ffffff', 0.8),
  backdropFilter: 'blur(14px)',
  boxShadow: `0 8px 30px ${alpha('#2b3a1e', 0.12)}`,
  ...theme.applyStyles('dark', { backgroundColor: alpha('#252d1b', 0.8) }),
  [theme.breakpoints.down('sm')]: {
    left: theme.spacing(1.5),
    right: theme.spacing(1.5),
    justifyContent: 'space-between',
    gap: 0,
  },
}))

export const HomeLink = styled(Link)({ display: 'flex', borderRadius: '50%' })

export const Logo = styled('img')({
  width: 36,
  height: 36,
  transition: 'transform 300ms',
  '&:hover': { transform: 'rotate(-20deg)' },
})

export const Links = styled('nav')({ display: 'flex' })

export const PageLink = styled(NavLink)(({ theme }) => ({
  position: 'relative',
  padding: theme.spacing(1, 2),
  borderRadius: 999,
  color: theme.vars.palette.text.primary,
  textDecoration: 'none',
  transition: 'color 200ms',
  '&:hover': { color: theme.vars.palette.primary.main },
  '&.active': { color: theme.vars.palette.primary.contrastText },
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(1),
    fontSize: '0.875rem',
  },
}))

export const ActivePill = styled(motion.span)(({ theme }) => ({
  position: 'absolute',
  inset: 0,
  borderRadius: 999,
  backgroundColor: theme.vars.palette.primary.main,
}))

export const Label = styled('span')({ position: 'relative' })
