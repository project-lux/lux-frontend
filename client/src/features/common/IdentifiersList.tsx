import React from 'react'

import StyledDataRow from '../../styles/shared/DataRow'

import Identifier from './Identifier'

interface IIdentifiersListProps {
  identifiers: Array<{
    label: string
    identifier: Array<string>
    carriedOutBy: Array<string>
  }>
  expandIdentifierColumn?: boolean
}

const IdentifiersList: React.FC<IIdentifiersListProps> = ({
  identifiers,
  expandIdentifierColumn = false,
}) => (
  <React.Fragment>
    {identifiers.map((identifier, ind) => (
      <StyledDataRow
        className="row mt-0"
        key={`${identifier.label}_${ind}`}
        data-testid={`identifiers-list-row-${ind}`}
      >
        <Identifier
          label={identifier.label}
          carriedOutBy={identifier.carriedOutBy}
          identifiers={identifier.identifier}
          expandColumns={expandIdentifierColumn}
          index={ind}
        />
      </StyledDataRow>
    ))}
  </React.Fragment>
)

export default IdentifiersList
