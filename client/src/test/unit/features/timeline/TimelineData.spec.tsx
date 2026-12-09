import { fireEvent, render, screen } from '@testing-library/react'
import React from 'react'
import { MemoryRouter } from 'react-router'
import { vi } from 'vitest'

import TimelineData from '../../../../features/timeline/TimelineData'
import TimelineParser from '../../../../lib/parse/timeline/TimelineParser'
import { timelineResults as mockTimelineResults } from '../../../data/timelineResults'

// the list itself is not under test here, and it needs the Redux store
vi.mock('../../../../features/timeline/List', () => ({
  default: () => <div data-testid="timeline-list" />,
}))

describe('TimelineData', () => {
  const parser = new TimelineParser(mockTimelineResults)

  it('moves focus to the filters toggle when the filters are reset', () => {
    render(
      <MemoryRouter>
        <TimelineData
          display="list"
          sortedKeys={parser.getSortedTimelineYears()}
          transformedData={parser.getTransformedTimelineData()}
          halLinkConfig={{}}
        />
      </MemoryRouter>,
    )

    fireEvent.click(screen.getByTestId('timeline-filters-toggle-button'))
    const checkboxes = screen
      .getByTestId('timeline-filters')
      .querySelectorAll('input[type="checkbox"]')
    fireEvent.click(checkboxes[0])

    fireEvent.click(screen.getByTestId('timeline-filter-reset-button'))

    expect(
      screen.queryByTestId('timeline-filter-reset-button'),
    ).not.toBeInTheDocument()
    expect(screen.getByTestId('timeline-filters-toggle-button')).toHaveFocus()
  })
})
