import React from 'react'

interface IDescriptiveTextProps {
  text: string
  className?: string
}

/**
 * Contains any text that is not interactive but is necessary for describing the advanced search options to users
 * @param {string} text text content to display within the component
 * @param {string} className optional; className for the component
 * @returns {JSX.Element}
 */
const DescriptiveText: React.FC<IDescriptiveTextProps> = ({
  text,
  className,
}) => (
  <p
    className={`mb-0 d-flex text-nowrap align-items-center justify-content-center ${className || ''}`}
  >
    {text}
  </p>
)

export default DescriptiveText
