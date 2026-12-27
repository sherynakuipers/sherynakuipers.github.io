import ExpandMore from '@mui/icons-material/ExpandMore'
import Menu from '@mui/material/Menu'
import MenuItem from '@mui/material/MenuItem'
import { styled } from '@mui/material/styles'

export const Arrow = styled(ExpandMore)({
  position: 'relative',
  fontSize: '1.25rem',
  transition: 'transform 200ms',
  '[aria-expanded="true"] > &': { transform: 'rotate(180deg)' },
})

export const PageMenu = styled(Menu)(({ theme }) => ({
  '& .MuiPaper-root': {
    marginTop: theme.spacing(1.5),
    borderRadius: 20,
    border: `1px solid ${theme.vars.palette.divider}`,
    backgroundImage: 'none',
  },
  '& .MuiList-root': { padding: theme.spacing(1) },
}))

export const PageItem = styled(MenuItem)(({ theme }) => ({
  padding: theme.spacing(1.25, 2),
  borderRadius: 12,
}))
