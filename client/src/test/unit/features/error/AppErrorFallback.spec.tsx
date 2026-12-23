import { render, screen } from '@testing-library/react'
import React from 'react'
import { ErrorBoundary } from 'react-error-boundary'
import { vi } from 'vitest'

import AppErrorFallback from '../../../../features/error/AppErrorFallback'
import { logAppError } from '../../../../lib/util/error'

const Thrower: React.FC = () => {
  throw new Error('boom')
}

describe('AppErrorFallback', () => {
  it('shows the fallback', () => {
    render(
      <ErrorBoundary FallbackComponent={AppErrorFallback} onError={logAppError}>
        <Thrower />
      </ErrorBoundary>,
    )

    expect(screen.getByRole('alert')).toHaveTextContent('Something went wrong')
  })

  it('logs the error when a child throws', () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})

    render(
      <ErrorBoundary FallbackComponent={AppErrorFallback} onError={logAppError}>
        <Thrower />
      </ErrorBoundary>,
    )

    expect(consoleError).toHaveBeenCalledWith(
      'Caught at app error boundary:',
      expect.objectContaining({ message: 'boom' }),
      expect.any(String),
    )

    consoleError.mockRestore()
  })
})
