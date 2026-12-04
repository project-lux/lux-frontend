import { expect, afterEach, beforeEach, vi } from 'vitest'
import { cleanup } from '@testing-library/react'
import * as matchers from '@testing-library/jest-dom/matchers'

import miscMocks from './integration/utils/miscMocks'
import {
  mockUseGetEstimatesQuery,
  resetMockEstimatesQuery,
} from './utils/mockUseGetEstimatesQuery'
import { mockUseLocation, resetMockLocation } from './utils/mockUseLocation'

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

// jsdom does not implement matchMedia. Evaluate min-width and max-width queries against
// window.innerWidth so tests can set a viewport width; other queries do not match.
vi.stubGlobal('matchMedia', (query: string): MediaQueryList => {
  const width = window.innerWidth
  const minWidth = /min-width:\s*([\d.]+)px/.exec(query)
  const maxWidth = /max-width:\s*([\d.]+)px/.exec(query)
  const matches =
    (minWidth !== null || maxWidth !== null) &&
    (minWidth === null || width >= Number(minWidth[1])) &&
    (maxWidth === null || width <= Number(maxWidth[1]))

  return {
    matches,
    media: query,
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  } as MediaQueryList
})

expect.extend(matchers)

beforeEach(() => {
  resetMockEstimatesQuery()
  resetMockLocation()
  miscMocks()
})

afterEach(() => {
  cleanup()
})
