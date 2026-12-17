import styled from 'styled-components'

import theme from '../theme'

interface IEntityPageSectionProps {
  $borderTopLeftRadius?: string
  $borderTopRightRadius?: string
}

const EntityPageSection = styled.div<IEntityPageSectionProps>`
  background: ${theme.color.white};
  box-shadow: 1px 1px 5px ${theme.color.black20};
  border-top-left-radius: ${(props) =>
    props.$borderTopLeftRadius || theme.border.radius};
  border-top-right-radius: ${(props) =>
    props.$borderTopRightRadius || theme.border.radius};
  border-bottom-right-radius: ${theme.border.radius};
  border-bottom-left-radius: ${theme.border.radius};
  margin: 0 0 ${theme.spacing.sectionGap};
  padding: 0.5rem;

  @media (min-width: ${theme.breakpoints.md}px) {
    padding: 1rem;
  }

  .accordion-item {
    border-radius: ${theme.border.radius};
    border: none;
  }

  .accordion-item:first-child > h2 > .accordion-button {
    border-top-left-radius: 8px;
    border-top-right-radius: 8px;
  }

  .accordion-item:last-child > h2 > .accordion-button.collapsed {
    border-bottom-left-radius: 8px;
    border-bottom-right-radius: 8px;
  }

  &.results,
  &.resultsAlert {
    box-shadow: 0px 2px 5px 5px ${theme.color.black10};
  }

  &.resultsEntityPageSection {
    padding: 0px;
  }

  &.timelineContainerFullscreen {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 9999;
    margin-bottom: 0;
  }
`

export default EntityPageSection
