import React from 'react'
import Dropdown from 'react-bootstrap/Dropdown'

import StyledDropdown from '../../styles/shared/Dropdown'

interface ISortDropdownProps {
  options: Record<string, string>
  handleChange: (x: string) => void
  className: string
  id: string
  label: string
  headerText: string
  selected?: string
}

const SortDropdown: React.FC<ISortDropdownProps> = ({
  options,
  handleChange,
  className,
  id,
  label,
  headerText,
  selected,
}) => {
  const handleOptionSelection = (value: string): void => {
    handleChange(value)
  }

  return (
    <StyledDropdown
      onSelect={(e) => handleOptionSelection(e as string)}
      className={className}
      data-testid={id}
    >
      <Dropdown.Toggle id={id} className="h-100" data-testid={`${id}-button`}>
        {selected !== undefined && options[selected] !== undefined
          ? options[selected]
          : label}
      </Dropdown.Toggle>

      <Dropdown.Menu>
        <Dropdown.Header>{headerText}</Dropdown.Header>
        {Object.entries(options).map(([key, value]) => (
          <Dropdown.Item
            key={key}
            as="button"
            type="button"
            eventKey={key}
            aria-label={`Sort by ${value}`}
            data-testid="search-results-sorting-option"
            active={selected === key}
          >
            {value}
          </Dropdown.Item>
        ))}
      </Dropdown.Menu>
    </StyledDropdown>
  )
}

export default SortDropdown
