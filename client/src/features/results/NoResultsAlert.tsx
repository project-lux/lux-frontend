import React from 'react'
import { Alert } from 'react-bootstrap'

interface INoResultsAlertProps {
  message: string | null
  variant?: string
  className?: string
}

const NoResultsAlert: React.FC<INoResultsAlertProps> = ({
  message,
  variant,
  className,
}) => (
  <Alert
    variant={variant || 'danger'}
    className={className || 'mt-2'}
    data-testid="results-error-alert"
  >
    {message || 'Your search yielded no results. Please try another search.'}
  </Alert>
)

export default NoResultsAlert
