import { Col } from 'react-bootstrap'
import styled from 'styled-components'

import theme from '../theme'

const ResponsiveCol = styled(Col)`
  display: block;

  @media (min-width: ${theme.breakpoints.md}px) {
    display: flex;
    justify-content: flex-end;
  }

  @media (min-width: ${theme.breakpoints.lg}px) {
    display: block;
    justify-content: flex-start;
  }

  @media (min-width: ${theme.breakpoints.xl}px) {
    display: flex;
    justify-content: flex-end;
  }
`

export default ResponsiveCol
