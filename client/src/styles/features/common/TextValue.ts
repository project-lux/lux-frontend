import styled from 'styled-components'

import theme from '../../theme'

interface IStyledTextValueProps {
  $displayType: string
  $itemSpacing: string
}

export const StyledTextValue = styled.div<IStyledTextValueProps>`
  dd {
    display: ${(props) => props.$displayType};
    overflow-wrap: break-word;
    margin-bottom: ${theme.spacing.verticalItemSingleSpacing};

    @media (min-width: ${theme.breakpoints.md}px) {
      margin-bottom: ${(props) =>
        props.$itemSpacing === 'double'
          ? theme.spacing.verticalItemDoubleSpacing
          : theme.spacing.verticalItemSingleSpacing};
    }
  }
`
