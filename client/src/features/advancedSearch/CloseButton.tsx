import React from 'react'

import LinkButton from '../../styles/features/advancedSearch/LinkButton'

interface ICloseButtonProps {
  setShowModal?: (x: boolean) => void
}

/**
 * Button to switch between advanced search and simple search.
 * @param {(x: boolean) => void} setShowModal optional; only used when switching to simple search, set AlertModal showModal value
 * @returns {JSX.Element}
 */
const CloseButton: React.FC<ICloseButtonProps> = ({
  setShowModal = () => null,
}) => {
  const handleSwitchToSimpleSearch = (): void => {
    setShowModal(true)
  }

  return (
    <LinkButton
      variant="link"
      type="button"
      className="searchToggle"
      id="search-toggle"
      value="searchToggle"
      aria-label="Close Advanced Search"
      onClick={() => handleSwitchToSimpleSearch()}
      data-testid="search-toggle-button"
    >
      Close Advanced Search
    </LinkButton>
  )
}

export default CloseButton
