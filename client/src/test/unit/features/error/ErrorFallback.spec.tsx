import { render, screen } from '@testing-library/react'
import React from 'react'
import { ErrorBoundary } from 'react-error-boundary'
import { MemoryRouter } from 'react-router'
import { vi } from 'vitest'

import { ErrorFallback } from '../../../../features/error/ErrorFallback'

const Thrower: React.FC = () => {
  throw new Error('boom')
}

describe('ErrorFallback', () => {
  let consoleError: ReturnType<typeof vi.spyOn>

  beforeEach(() => {
    consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})
    render(
      <MemoryRouter>
        <ErrorBoundary FallbackComponent={ErrorFallback}>
          <Thrower />
        </ErrorBoundary>
      </MemoryRouter>,
    )
  })

  afterEach(() => {
    consoleError.mockRestore()
  })

  it('announces the error', () => {
    expect(screen.getByRole('alert')).toHaveTextContent('Something went wrong')
  })

  it('renders a descriptive feedback link', () => {
    expect(
      screen.getByRole('link', { name: 'Submit feedback about this issue' }),
    ).toBeInTheDocument()
  })

  it('logs the error', () => {
    expect(consoleError).toHaveBeenCalledWith(
      'Caught at error boundary:',
      expect.objectContaining({ message: 'boom' }),
    )
  })
})
