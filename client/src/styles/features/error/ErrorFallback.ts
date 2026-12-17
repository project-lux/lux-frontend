import styled from 'styled-components'

import theme from '../../theme'

/*
 * Contrast against errorBg (#FFF0F0), WCAG AA:
 * - text, theme.color.black (#222): about 14:1 (1.4.3, needs 4.5:1)
 * - title, theme.color.dangerRed (#C21F2F): about 5.4:1 (1.4.3, needs 4.5:1)
 * - links, theme.color.link (#286DC0): about 4.7:1 (1.4.3, needs 4.5:1)
 * - left border, dangerRed: about 5.9:1 against the white page (1.4.11, needs 3:1)
 */
const ErrorFallback = styled.div`
  color: ${theme.color.black};
  background-color: ${theme.color.errorBg};
  border-left: 4px solid ${theme.color.dangerRed};
  border-radius: ${theme.border.radius};
  padding: 0.75rem 1rem;
  margin: 1rem 0;

  .error-fallback-title {
    color: ${theme.color.dangerRed};
    font-weight: ${theme.font.weight.bold};
    margin-bottom: 0.25rem;
  }

  .error-fallback-message {
    margin-bottom: 0;
  }

  a {
    color: ${theme.color.link};
    text-decoration: underline;
  }
`

export default ErrorFallback
