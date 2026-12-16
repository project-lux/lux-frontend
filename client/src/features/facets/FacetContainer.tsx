import React from 'react'
import { useLocation, useParams } from 'react-router'
import { Col, Row } from 'react-bootstrap'
import { ErrorBoundary } from 'react-error-boundary'

import { ResultsTab } from '../../types/ResultsTab'
import { facetNamesLists } from '../../config/facets'
import { searchScope } from '../../config/searchTypes'
import { getFacetData } from '../../lib/facets/helper'
import { ICriteria } from '../../types/ISearchResults'
import { ErrorFallback } from '../error/ErrorFallback'

import FacetAccordion from './FacetAccordion'
import SelectionContainer from './SelectionContainer'

const FacetContainer: React.FC = () => {
  const { search } = useLocation()
  const { tab } = useParams<keyof ResultsTab>() as ResultsTab
  const facetsRequested = facetNamesLists[tab]
  const scope = searchScope[tab]
  const facetData = getFacetData(tab, search, scope)
  if (facetData !== null && facetData.mainQuery !== null) {
    const { mainQuery, facetQuery, selectedFacets } = facetData

    return (
      <Row className="ps-3 w-100" style={{ height: 'max-content' }}>
        <ErrorBoundary FallbackComponent={ErrorFallback}>
          <SelectionContainer
            key={JSON.stringify(facetQuery)}
            facetQuery={facetQuery}
            scope={scope}
            selectedFacets={selectedFacets}
          />
        </ErrorBoundary>
        <Col xs={12} className="px-0">
          <ErrorBoundary FallbackComponent={ErrorFallback}>
            <FacetAccordion
              key={search}
              criteria={mainQuery}
              requestedFacets={facetsRequested}
              facetQuery={facetQuery as ICriteria}
              scope={scope}
              selectedFacets={selectedFacets}
            />
          </ErrorBoundary>
        </Col>
      </Row>
    )
  }
  return null
}

export default FacetContainer
