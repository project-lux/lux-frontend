import { fireEvent, render, screen } from '@testing-library/react'
import React from 'react'
import { vi } from 'vitest'

import MoreLikeThis from '../../../../features/common/MoreLikeThis'
import ILinks from '../../../../types/data/ILinks'

const uri = 'https://endpoint.yale.edu/data/person/current'
const href = 'https://endpoint.yale.edu/api/search/agent?q=similar'
const links = {
  'lux:agentMoreLikeThis': { href, _estimate: 1 },
} as unknown as ILinks
const mockItems = (count: number): Array<{ id: string; type: string }> =>
  Array.from({ length: count }, (_, i) => ({
    id: `https://endpoint.yale.edu/data/person/similar-${i}`,
    type: 'Person',
  }))

const mockUseSearchQuery = vi.fn()

vi.mock('../../../../redux/api/ml_api', () => ({
  useGetSearchRelationshipQuery: (...args: Array<unknown>) =>
    mockUseSearchQuery(...args),
}))

vi.mock('../../../../lib/pushClientEvent', () => ({
  pushClientEvent: vi.fn(),
}))

vi.mock('../../../../features/results/PersonSnippet', () => ({
  default: ({ uri: itemUri, view }: { uri: string; view: string }) => (
    <div data-testid="similar-card" data-view={view}>
      {itemUri}
    </div>
  ),
}))

describe('MoreLikeThis', () => {
  beforeEach(() => {
    mockUseSearchQuery.mockReset()
  })

  it('requests 25 records from the More Like This HAL link', () => {
    mockUseSearchQuery.mockReturnValue({ isSuccess: false })
    render(<MoreLikeThis uri={uri} scope="agent" links={links} />)

    const [params, options] = mockUseSearchQuery.mock.calls[0]
    expect(params).toEqual({ uri: href, pageLength: 25 })
    expect(options).toEqual({ skip: false })
  })

  it('renders nothing and skips the request without the HAL link', () => {
    mockUseSearchQuery.mockReturnValue({ isSuccess: false })
    render(<MoreLikeThis uri={uri} scope="place" links={links} />)

    const [, options] = mockUseSearchQuery.mock.calls[0]
    expect(options).toEqual({ skip: true })
    expect(screen.queryByTestId('more-like-this-container')).toBeNull()
  })

  it('renders nothing when there are no similar records', () => {
    mockUseSearchQuery.mockReturnValue({
      isSuccess: true,
      data: { orderedItems: [] },
    })
    render(<MoreLikeThis uri={uri} scope="agent" links={links} />)

    expect(screen.queryByTestId('more-like-this-container')).toBeNull()
  })

  it('renders the first five records as grid cards', () => {
    mockUseSearchQuery.mockReturnValue({
      isSuccess: true,
      data: { orderedItems: mockItems(25) },
    })
    render(<MoreLikeThis uri={uri} scope="agent" links={links} />)

    expect(screen.getByText('More Like This')).toBeInTheDocument()
    const cards = screen.getAllByTestId('similar-card')
    expect(cards).toHaveLength(5)
    expect(cards[0]).toHaveAttribute('data-view', 'grid')
    expect(screen.getByTestId('more-like-this-page')).toHaveTextContent(
      '1 of 5',
    )
    expect(screen.getByTestId('more-like-this-previous')).toBeDisabled()
  })

  it('pages through the records', () => {
    mockUseSearchQuery.mockReturnValue({
      isSuccess: true,
      data: { orderedItems: mockItems(25) },
    })
    render(<MoreLikeThis uri={uri} scope="agent" links={links} />)

    fireEvent.click(screen.getByTestId('more-like-this-next'))
    expect(screen.getByTestId('more-like-this-page')).toHaveTextContent(
      '2 of 5',
    )
    expect(
      screen.getByText('https://endpoint.yale.edu/data/person/similar-5'),
    ).toBeInTheDocument()
  })

  it('leaves out the current record and hides paging for a single page', () => {
    mockUseSearchQuery.mockReturnValue({
      isSuccess: true,
      data: { orderedItems: [{ id: uri, type: 'Person' }, ...mockItems(3)] },
    })
    render(<MoreLikeThis uri={uri} scope="agent" links={links} />)

    expect(screen.getAllByTestId('similar-card')).toHaveLength(3)
    expect(screen.queryByTestId('more-like-this-next')).toBeNull()
  })
})
