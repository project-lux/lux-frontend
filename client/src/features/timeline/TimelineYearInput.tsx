import React, { ChangeEvent, KeyboardEvent, useState } from 'react'
import { Form } from 'react-bootstrap'

import { validateYearInput } from '../../lib/parse/timeline/timelineGraphHelper'

interface ITimelineYearInputProps {
  id: string
  label: string
  field: 'start' | 'end'
  years: Array<string>
  index: number
  otherIndex: number
  hintId: string
  onCommit: (index: number) => void
}

/**
 * A year input for the timeline filters. The value is only applied when the
 * user presses Enter or leaves the field, so partially typed years are not
 * applied while typing. Invalid values are kept so they can be corrected.
 */
const TimelineYearInput: React.FC<ITimelineYearInputProps> = ({
  id,
  label,
  field,
  years,
  index,
  otherIndex,
  hintId,
  onCommit,
}) => {
  const [draft, setDraft] = useState<string>(years[index])
  const [error, setError] = useState<string | null>(null)
  // number inputs report an empty value for text that is not a number, such as "abc"
  const [badInput, setBadInput] = useState<boolean>(false)

  // Show the new year when the range changes elsewhere, such as from the Brush
  const [prevYear, setPrevYear] = useState<string>(years[index])
  if (years[index] !== prevYear) {
    setPrevYear(years[index])
    setDraft(years[index])
    setError(null)
    setBadInput(false)
  }

  const commit = (): void => {
    // pass the non-numeric text on so it gets the "whole number" message rather than "Enter a year"
    const result = validateYearInput(
      badInput ? 'NaN' : draft,
      years,
      field,
      otherIndex,
    )
    if (result.error !== null) {
      setError(result.error)
      return
    }
    setError(null)
    setDraft(years[result.index])
    if (result.index !== index) {
      onCommit(result.index)
    }
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>): void => {
    if (event.key === 'Enter') {
      event.preventDefault()
      commit()
    }
  }

  const handleChange = (event: ChangeEvent<HTMLInputElement>): void => {
    setDraft(event.target.value)
    setBadInput(event.target.validity.badInput)
  }

  const errorId = `${id}-error`

  return (
    <Form.Group controlId={id}>
      <Form.Label className="mb-1">{label}</Form.Label>
      <Form.Control
        type="number"
        step={1}
        min={years[0]}
        max={years[years.length - 1]}
        autoComplete="off"
        value={draft}
        onChange={handleChange}
        onBlur={commit}
        onKeyDown={handleKeyDown}
        isInvalid={error !== null}
        aria-invalid={error !== null}
        aria-describedby={error !== null ? `${hintId} ${errorId}` : hintId}
        data-testid={id}
      />
      {error !== null && (
        <Form.Control.Feedback
          type="invalid"
          id={errorId}
          role="alert"
          data-testid={errorId}
        >
          {error}
        </Form.Control.Feedback>
      )}
    </Form.Group>
  )
}

export default TimelineYearInput
