import React from 'react'
import styled from 'styled-components'

import theme from '../../styles/theme'
import { pushClientEvent } from '../../lib/pushClientEvent'

import AiInfoPopover from './AiInfoPopover'

interface IAiToggleButtonProps {
  linkStyle: {
    color: string
    textDecoration: string
  }
  isStickyHeaderActive: boolean
  isAiSearch: boolean
  handleToggle: () => void
  isInHeader?: boolean
}

const StyledWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;

  @media (max-width: ${theme.breakpoints.md}px) {
    gap: 4px;
  }
`

const StyledLabel = styled.span<{
  $color: string
}>`
  font-size: 1rem;
  color: ${(props): string => props.$color};
  font-weight: ${theme.font.weight.regular};
`

const StyledSwitch = styled.label`
  position: relative;
  display: inline-block;
  width: 44px;
  height: 24px;
  cursor: pointer;
`

const StyledSwitchInput = styled.input`
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
`

const StyledSwitchSlider = styled.span<{
  $isActive: boolean
  $color: string
  isStickyHeaderActive: boolean
  isInHeader: boolean
}>`
  position: absolute;
  inset: 0;
  border-radius: 24px;
  border: ${(props): string => {
    return `1px solid ${props.$isActive ? `${props.$color}` : `${theme.color.gray}`}`
  }};
  background-color: ${(props): string =>
    props.$isActive ? `${props.$color}` : `${theme.color.gray}`};
  transition: background-color 0.2s ease-in-out;

  &::before {
    content: '';
    position: absolute;
    top: 2px;
    left: 2px;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background-color: ${(props): string => {
      if (props.$isActive && (props.isStickyHeaderActive || props.isInHeader)) {
        return theme.color.primary.blue
      }
      if (!props.$isActive && props.isStickyHeaderActive) {
        return props.$color
      }
      if (props.$isActive && !props.isStickyHeaderActive) {
        return theme.color.white
      }
      if (!props.$isActive && !props.isStickyHeaderActive) {
        return theme.color.white
      }
      return props.$color
    }};
    transition: transform 0.2s ease-in-out;
    transform: translateX(
      ${(props): string => (props.$isActive ? '20px' : '0')}
    );
  }
`

const AiToggleButton: React.FC<IAiToggleButtonProps> = ({
  linkStyle,
  isStickyHeaderActive,
  isAiSearch,
  handleToggle,
  isInHeader = false,
}) => {
  const handleToggleClick = (): void => {
    pushClientEvent(
      'Toggle Button',
      'Selected',
      `AI-Assisted Search ${isAiSearch ? 'Off' : 'On'}`,
    )
    handleToggle()
  }

  return (
    <StyledWrapper>
      <StyledSwitch className="aiAssistedSearchToggleButton">
        <StyledSwitchInput
          type="checkbox"
          checked={isAiSearch}
          onChange={handleToggleClick}
          aria-label={`Turn AI-Assisted Search ${isAiSearch ? 'Off' : 'On'}`}
          data-testid="toggle-ai-assisted-search-button"
        />
        <StyledSwitchSlider
          $isActive={isAiSearch}
          $color={linkStyle.color}
          isStickyHeaderActive={isStickyHeaderActive}
          isInHeader={isInHeader}
        />
      </StyledSwitch>
      <StyledLabel
        className="aiAssistedSearchToggleButtonLabel"
        $color={linkStyle.color}
      >
        AI-Assisted Search
      </StyledLabel>
      <AiInfoPopover
        buttonColor={linkStyle.color}
        popoverText="Enables the LUX AI to interpret and provide suggestions for your search."
        id="ai-toggle-button-popover"
        ariaLabel="Learn more about AI-Assisted Search"
      />
    </StyledWrapper>
  )
}

export default AiToggleButton
