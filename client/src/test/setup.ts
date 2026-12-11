import { expect, afterEach, beforeEach, vi } from 'vitest'
import { cleanup } from '@testing-library/react'
import * as matchers from '@testing-library/jest-dom/matchers'
import { cloneDeep } from 'lodash'

import config from '../config/config'

import miscMocks from './integration/utils/miscMocks'
import {
  mockUseGetEstimatesQuery,
  resetMockEstimatesQuery,
} from './utils/mockUseGetEstimatesQuery'
import { mockUseLocation, resetMockLocation } from './utils/mockUseLocation'
import { advancedSearchConfig } from './data/advancedSearchConfig'

// Mock useLocation from react-router. It does not need to return anything specific.
vi.mock('react-router', async () => {
  const actual = await vi.importActual('react-router')
  return {
    ...actual,
    useLocation: mockUseLocation,
  }
})

vi.mock('../redux/api/ml_api', async () => {
  const actual = await vi.importActual('../redux/api/ml_api')
  return {
    ...actual,
    useGetEstimatesQuery: mockUseGetEstimatesQuery,
  }
})

class ResizeObserverMock {
  observe = vi.fn()
  unobserve = vi.fn()
  disconnect = vi.fn()
}

vi.stubGlobal('ResizeObserver', ResizeObserverMock)

expect.extend(matchers)

beforeEach(() => {
  config.setAdvancedSearch(cloneDeep(advancedSearchConfig))
  resetMockEstimatesQuery()
  resetMockLocation()
  miscMocks()
})

afterEach(() => {
  cleanup()
})
