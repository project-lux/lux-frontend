import React from 'react'
import { Provider } from 'react-redux'
import { MemoryRouter as Router } from 'react-router'

import Routes from '../../../features/common/LuxRoutes'
import { store } from '../../../app/store'

interface IAppRenderProps {
  route: string
}

const AppRender: React.FC<IAppRenderProps> = ({ route }) => (
  <React.StrictMode>
    <Provider store={store}>
      <Router initialEntries={[route]} initialIndex={1}>
        <Routes />
      </Router>
    </Provider>
  </React.StrictMode>
)

export default AppRender
