import React, { type JSX } from 'react'

import { StyledTextValue } from '../../styles/features/common/TextValue'
import { getListItemKey } from '../../lib/util/ui'

interface ITextValueProps {
  className?: string
  values: Array<string> | JSX.Element[]
  displayType?: string
  itemSpacing?: 'single' | 'double'
}

// Take a list of strings or React elements and wrap each item in <dd>.
const TextValue: React.FC<ITextValueProps> = ({
  className = 'col-md-12',
  values,
  displayType = 'block',
  itemSpacing = 'single',
}) => (
  <StyledTextValue
    className={`${className} col-sm-12`}
    $displayType={displayType}
    $itemSpacing={itemSpacing}
    data-testid="text-value"
  >
    {values.map((value: string | JSX.Element, ind: number) => (
      <dd
        key={getListItemKey(value, ind)}
        data-testid="text-value-detail-description"
      >
        {value}
      </dd>
    ))}
  </StyledTextValue>
)

export default TextValue
