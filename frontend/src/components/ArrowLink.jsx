import ArrowForward from '@mui/icons-material/ArrowForward'
import Button from '@mui/material/Button'
import { styled } from '@mui/material/styles'
import { Link } from 'react-router'

const StyledButton = styled(Button)({
  '& .MuiButton-endIcon': { transition: 'transform 200ms' },
  '&:hover .MuiButton-endIcon': { transform: 'translateX(4px)' },
})

export default function ArrowLink(props) {
  return (
    <StyledButton
      component={Link}
      variant="contained"
      endIcon={<ArrowForward />}
      {...props}
    />
  )
}
