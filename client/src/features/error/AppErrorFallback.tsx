import React from 'react'
import type { FallbackProps } from 'react-error-boundary'

import PrimaryButton from '../../styles/shared/PrimaryButton'
import SecondaryButton from '../../styles/shared/SecondaryButton'
import theme from '../../styles/theme'

/**
 * Last-resort fallback for errors no other boundary caught. It renders outside
 * the Redux store, the router and GlobalStyle, and anything here could be what
 * failed, so it uses only plain HTML and Bootstrap classes.
 */
const AppErrorFallback: React.FC<FallbackProps> = () => (
  <main
    className="container py-5"
    role="alert"
    data-testid="app-error-fallback"
  >
    <h1 className="h3">Something went wrong</h1>
    <p>LUX ran into an unexpected problem and could not display this page.</p>
    {/* A full reload starts the app fresh; resetting the boundary would
        re-render the same state and most likely fail again */}
    <PrimaryButton
      type="button"
      className="btn btn-primary me-2"
      padding="6px"
      borderRadius={theme.border.radius}
      onClick={() => window.location.reload()}
      data-testid="app-error-reload-button"
    >
      Reload the page
    </PrimaryButton>
    {/* a plain link, not the router's Link, because the router may be what failed */}
    <SecondaryButton
      className="btn btn-outline-primary"
      href="/"
      data-testid="app-error-home-link"
    >
      Go to the home page
    </SecondaryButton>
  </main>
)

export default AppErrorFallback
