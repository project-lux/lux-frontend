import { fireEvent, render, screen } from '@testing-library/react'
import React from 'react'
import { vi } from 'vitest'

import TimelineYearInput from '../../../../features/timeline/TimelineYearInput'

const years = ['-500', '-2', '0', '1950']

const renderInput = (
  onCommit: (index: number) => void,
  field: 'start' | 'end' = 'start',
): HTMLInputElement => {
  render(
    <TimelineYearInput
      id="year-input"
      label="From"
      field={field}
      years={years}
      index={field === 'start' ? 3 : 0}
      otherIndex={field === 'start' ? 3 : 0}
      hintId="hint"
      onCommit={onCommit}
    />,
  )
  return screen.getByTestId('year-input') as HTMLInputElement
}

describe('TimelineYearInput', () => {
  it('is a number input limited to the first and last years, including B.C.E. years', () => {
    const input = renderInput(vi.fn())
    expect(input).toHaveAttribute('type', 'number')
    expect(input).toHaveAttribute('min', '-500')
    expect(input).toHaveAttribute('max', '1950')
  })

  it('commits a negative year on Enter', () => {
    const onCommit = vi.fn()
    const input = renderInput(onCommit)
    fireEvent.change(input, { target: { value: '-500' } })
    fireEvent.keyDown(input, { key: 'Enter' })
    expect(onCommit).toHaveBeenCalledWith(0)
    expect(screen.queryByTestId('year-input-error')).not.toBeInTheDocument()
  })

  it('commits a negative year on blur', () => {
    const onCommit = vi.fn()
    const input = renderInput(onCommit)
    fireEvent.change(input, { target: { value: '-2' } })
    fireEvent.blur(input)
    expect(onCommit).toHaveBeenCalledWith(1)
  })

  it('shows an error for a negative year that is not in the timeline', () => {
    const onCommit = vi.fn()
    const input = renderInput(onCommit)
    fireEvent.change(input, { target: { value: '-100' } })
    fireEvent.blur(input)
    expect(onCommit).not.toHaveBeenCalled()
    expect(screen.getByTestId('year-input-error')).toBeInTheDocument()
  })
})
