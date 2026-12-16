import { render, screen } from '@testing-library/react'
import React from 'react'
import { Provider } from 'react-redux'
import { MemoryRouter, Route, Routes } from 'react-router'
import { vi } from 'vitest'

import ResultsPageContent from '../../../../features/results/ResultsPageContent'
import { store } from '../../../../app/store'
import { ISearchResponse } from '../../../../types/ISearchResponse'
import { ISearchResults } from '../../../../types/ISearchResults'
import { setMockLocation } from '../../../utils/mockUseLocation'

// The facets make their own requests when they mount, so whether they are mounted is what is tested here
vi.mock('../../../../features/facets/FacetContainer', () => ({
  default: () => <div data-testid="mock-facet-container" />,
}))
vi.mock('../../../../features/results/ResultsHeader', () => ({
  default: () => <div />,
}))
vi.mock('../../../../features/results/ObjectSnippet', () => ({
  default: () => <div />,
}))

const query = '{"name":"print","_scope":"item"}'
const searchFor = (q: string, extra = ''): string =>
  `q=${encodeURIComponent(q)}&pageLength=20${extra}`

const results: ISearchResults = {
  '@context': '',
  id: 'https://endpoint.yale.edu/api/search/item?q=x&page=1',
  type: 'OrderedCollectionPage',
  partOf: [{ id: '', type: 'OrderedCollection', totalItems: 1 }],
  orderedItems: [
    { id: 'https://endpoint.yale.edu/data/object/1', type: 'HumanMadeObject' },
  ],
} as unknown as ISearchResults

const fetching = {
  data: undefined,
  isSuccess: false,
  isLoading: true,
  isError: false,
  isFetching: true,
  status: 'pending',
} as unknown as ISearchResponse

const settled = {
  data: results,
  isSuccess: true,
  isLoading: false,
  isError: false,
  isFetching: false,
  status: 'fulfilled',
} as unknown as ISearchResponse

const refetching = {
  ...settled,
  isFetching: true,
  status: 'pending',
} as unknown as ISearchResponse

const page = (searchResponse: ISearchResponse): React.JSX.Element => (
  <Provider store={store}>
    <MemoryRouter initialEntries={['/view/results/objects']}>
      <Routes>
        <Route
          path="/view/results/:tab"
          element={
            <ResultsPageContent
              searchResponse={searchResponse}
              isMobile={false}
            />
          }
        />
      </Routes>
    </MemoryRouter>
  </Provider>
)

describe('ResultsPageContent facets', () => {
  beforeEach(() => {
    setMockLocation({
      pathname: '/view/results/objects',
      search: searchFor(query),
    })
  })

  it('does not mount the facets while the search is running', () => {
    render(page(fetching))
    expect(screen.queryByTestId('mock-facet-container')).toBeNull()
  })

  it('mounts the facets once the search has finished', () => {
    const { rerender } = render(page(fetching))
    rerender(page(settled))
    expect(screen.getByTestId('mock-facet-container')).toBeInTheDocument()
  })

  it('mounts the facets when the search failed', () => {
    render(
      page({
        ...fetching,
        isLoading: false,
        isFetching: false,
        isError: true,
        error: { data: { errorMessage: 'failed' } },
        status: 'rejected',
      } as unknown as ISearchResponse),
    )
    expect(screen.getByTestId('mock-facet-container')).toBeInTheDocument()
  })

  it('keeps the facets while another page of the same search loads', () => {
    const { rerender } = render(page(settled))
    setMockLocation({
      pathname: '/view/results/objects',
      search: searchFor(query, '&page=2'),
    })
    rerender(page(refetching))
    expect(screen.getByTestId('mock-facet-container')).toBeInTheDocument()
  })

  it('waits again when a facet is selected, since that changes the search', () => {
    const { rerender } = render(page(settled))
    setMockLocation({
      pathname: '/view/results/objects',
      search: searchFor(
        query,
        `&if=${encodeURIComponent('{"itemIsOnline":1}')}`,
      ),
    })
    rerender(page(refetching))
    expect(screen.queryByTestId('mock-facet-container')).toBeNull()
    rerender(page(settled))
    expect(screen.getByTestId('mock-facet-container')).toBeInTheDocument()
  })
})
