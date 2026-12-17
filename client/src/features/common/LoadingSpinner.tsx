import React from 'react'
import { Spinner } from 'react-bootstrap'

interface ILoadingSpinnerProps {
  size?: 'sm'
  className?: string
}

const LoadingSpinner: React.FC<ILoadingSpinnerProps> = ({
  size,
  className,
}) => (
  <Spinner
    animation="border"
    role="status"
    size={size}
    className={className}
    data-testid="loading-spinner"
  >
    <span className="visually-hidden">Loading...</span>
  </Spinner>
)

export default LoadingSpinner
