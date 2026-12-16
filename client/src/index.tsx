import React from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.css'
import 'bootstrap/dist/js/bootstrap.bundle'
import { Provider } from 'react-redux'
import { ErrorBoundary } from 'react-error-boundary'

import { logAppError } from './lib/util/error'
import App from './App'
import AppErrorFallback from './features/error/AppErrorFallback'
import BrowserVerification from './features/common/BrowserVerification'
import { store } from './app/store'
import { installSearchBroadcastListener } from './lib/searchBroadcast'

// Registered before the first render so a BROADCAST_SEARCH sent immediately
// after load is captured. Requests are only authorized later, once the
// allowlist arrives with the rest of the configuration.
installSearchBroadcastListener()

const container = document.getElementById('root')

const root = createRoot(container!)
root.render(
  <React.StrictMode>
    {/* Last-resort boundary, outside the store so it also catches errors from
        BrowserVerification and the app's startup code */}
    <ErrorBoundary FallbackComponent={AppErrorFallback} onError={logAppError}>
      <Provider store={store}>
        <BrowserVerification>
          <App />
        </BrowserVerification>
      </Provider>
    </ErrorBoundary>
  </React.StrictMode>,
)
