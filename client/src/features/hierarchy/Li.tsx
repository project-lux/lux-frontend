import React, { useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router'

import useApiText from '../../lib/hooks/useApiText'
import { stripYaleIdPrefix } from '../../lib/parse/data/helper'
import { pushClientEvent } from '../../lib/pushClientEvent'

interface ILiProps {
  id: string
  indexToFocus?: boolean
  ind?: string
  focusOnLiElement?: boolean
}

const Li: React.FC<ILiProps> = ({
  id,
  indexToFocus = false,
  ind,
  focusOnLiElement = false,
}) => {
  const loc = useLocation()
  const { value: entityName } = useApiText({
    textOrUri: id,
    pageUri: loc.pathname,
  })
  const ref = useRef<HTMLAnchorElement>(null)

  // Focus this link only when the list length changes and it is the link to focus,
  // so later re-renders do not pull focus back to it
  useEffect(() => {
    if (focusOnLiElement && indexToFocus) {
      ref.current?.focus()
    }
  }, [focusOnLiElement, indexToFocus])

  return (
    <li id={ind}>
      <Link
        to={{
          pathname: `/view/${stripYaleIdPrefix(id)}`,
        }}
        aria-label={entityName || 'unknown name'}
        role="link"
        onClick={() =>
          pushClientEvent('Entity Link', 'Selected', 'Hierarchy Link')
        }
        ref={ref}
        data-testid={`${stripYaleIdPrefix(id)}-record-link`}
      >
        {entityName || 'unknown name'}
      </Link>
    </li>
  )
}

export default Li
