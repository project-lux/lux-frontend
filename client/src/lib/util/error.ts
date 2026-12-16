import type { ErrorInfo } from 'react'

/**
 * Logs an error caught by the app-level boundary.
 * @param {Error} error; the error that was thrown
 * @param {ErrorInfo} info; React's details, including the component stack
 * @returns {void}
 */
export const logAppError = (error: Error, info: ErrorInfo): void => {
  console.error('Caught at app error boundary:', error, info.componentStack)
}
