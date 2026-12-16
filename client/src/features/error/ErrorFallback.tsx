import React, { useEffect } from 'react'
import type { FallbackProps } from 'react-error-boundary'

import StyledErrorFallback from '../../styles/features/error/ErrorFallback'
import FeedbackButton from '../common/FeedbackButton'

/**
 * Fallback for a section of a page that failed to render. The rest of the page stays usable.
 * @param {unknown} error; the error that was thrown
 * @returns {JSX.Element}
 */
export const ErrorFallback: React.FC<FallbackProps> = ({ error }) => {
  // Logged in an effect rather than during render so it runs once per error,
  // not on every render (or twice in StrictMode)
  useEffect(() => {
    console.error('Caught at error boundary:', error)
  }, [error])

  return (
    <StyledErrorFallback role="alert" data-testid="error-fallback">
      <p className="error-fallback-title">
        <i
          className="bi bi-exclamation-triangle-fill me-2"
          aria-hidden="true"
        />
        Something went wrong
      </p>
      <p className="error-fallback-message">
        This component could not be displayed.{' '}
        <FeedbackButton linkName="Submit feedback about this issue" />
      </p>
    </StyledErrorFallback>
  )
}
