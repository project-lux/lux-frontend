import React, { useState } from 'react'
import { useNavigate, useLocation, useParams } from 'react-router'
import sanitizeHtml from 'sanitize-html'
import { Button, Col, Row } from 'react-bootstrap'
import styled from 'styled-components'
import { ErrorBoundary } from 'react-error-boundary'

import theme from '../../styles/theme'
import useResizeableWindow from '../../lib/hooks/useResizeableWindow'
import StyledResultsHeader from '../../styles/features/results/ResultsHeader'
import StyledHr from '../../styles/shared/Hr'
import { pushClientEvent } from '../../lib/pushClientEvent'
import { getParamPrefix } from '../../lib/util/params'
import EntityResultsDescription from '../cms/EntityResultsDescription'
import { ResultsTab } from '../../types/ResultsTab'
import LuxOverlay from '../common/LuxOverlay'
import MobileSelectedFacets from '../facets/MobileSelectedFacets'
import {
  advancedSearchTitles,
  resultsHeaderOverlays,
  searchScope,
} from '../../config/searchTypes'
import { useWindowWidth } from '../../lib/hooks/useWindowWidth'
import { ISearchResults } from '../../types/ISearchResults'
import InterpretationContainer from '../aiAssistedSearch/InterpretationContainer'
import { ICurrentSearchState } from '../../redux/slices/currentSearchSlice'
import { useAppSelector } from '../../app/hooks'
import { AI_REFINEMENT_PARAM } from '../../config/aiAssistedSearch/variables'
import { ErrorFallback } from '../error/ErrorFallback'

import Sort from './Sort'
import PageLengthDropdown from './PageLengthDropdown'

const StyledDescriptiveText = styled.div`
  p {
    margin-bottom: 0px;
  }
`
interface IResultsHeader {
  total: number
  resultsData?: ISearchResults
  headingRef?: React.Ref<HTMLHeadingElement>
}

const ResultsHeader: React.FC<IResultsHeader> = ({ total, headingRef }) => {
  const navigate = useNavigate()
  const { pathname, search } = useLocation() as {
    pathname: string
    search: string
  }
  const { tab } = useParams<keyof ResultsTab>() as ResultsTab
  const paramPrefix = getParamPrefix(tab)
  const queryString = new URLSearchParams(search)
  const label = advancedSearchTitles[tab] || ''
  const overlay = resultsHeaderOverlays[tab]

  const [isMobile, setIsMobile] = useState<boolean>(
    window.innerWidth < theme.breakpoints.md,
  )
  const { width } = useWindowWidth()
  useResizeableWindow(setIsMobile)

  const asSearchState = useAppSelector(
    (searchState) => searchState.currentSearch as ICurrentSearchState,
  )
  const isAiSearch = asSearchState.isAiSearch

  // set list vs grid view
  const currentView = queryString.has('view') ? queryString.get('view') : 'list'

  // Set sorting options
  const sortName = `${paramPrefix}s`
  const sort = queryString.has(sortName)
    ? (queryString.get(sortName)?.split(':')[0] as string)
    : undefined
  const sortDirectionParamValue = queryString.has(sortName)
    ? (queryString.get(sortName)?.split(':')[1] as string)
    : undefined
  const descriptiveText = EntityResultsDescription(overlay) || ''
  const isRefineSearch = queryString.has(AI_REFINEMENT_PARAM)
    ? queryString.get(AI_REFINEMENT_PARAM) === 'true'
    : false

  // toggle view between list and image view
  const changeView = (selectedView: string): void => {
    pushClientEvent(
      'Results View Toggle',
      'Selected',
      `To ${selectedView} View`,
    )

    queryString.set('view', selectedView)
    navigate({
      pathname,
      search: `?${queryString.toString()}`,
    })
  }

  return (
    <div>
      <Row className="px-2 resultsHeaderTitleRow">
        <Col className="resultsHeaderTitleCol d-inline-flex align-items-center">
          <StyledResultsHeader
            className="mb-0 resultsHeaderTitle"
            data-testid="results-header-title"
            ref={headingRef}
            // focusable by script (after an advanced search is submitted) but not a tab stop
            tabIndex={-1}
            aria-label={`Results header: ${total} ${label} results`}
          >
            {total} {label} results
          </StyledResultsHeader>
          {(tab === 'objects' || tab === 'works') && <LuxOverlay />}
        </Col>
      </Row>
      <Row className="px-2 resultsHeaderControlsRow">
        <Col
          className="resultsHeaderDescriptiveTextCol"
          xs={12}
          sm={12}
          md={7}
          lg={7}
          xl={7}
        >
          <StyledDescriptiveText
            className="descriptiveText"
            dangerouslySetInnerHTML={{
              __html: sanitizeHtml(descriptiveText),
            }}
            data-testid="results-page-cms-descriptor"
          />
        </Col>
        {/* If the search is an AI assisted search and the user is on a mobile device, show the interpretation container at this location */}
        {isAiSearch && isMobile && (
          <Col
            xs={12}
            sm={12}
            md={12}
            lg={12}
            xl={12}
            className="my-2 aiAssistedSearchRefinementRow"
          >
            <InterpretationContainer
              className="refineSearchWithAiButton"
              showRefineButton={!isMobile}
            />
          </Col>
        )}
        <Col
          xs={12}
          sm={12}
          md={5}
          lg={5}
          xl={5}
          className={`d-flex align-items-end justify-content-end resultsHeaderOptionsCol ${width < theme.breakpoints.sm ? 'px-0' : ''}`}
          data-testid="results-header-options"
        >
          <Row
            className={`w-100 h-100 d-flex justify-content-end resultsHeaderOptionsRow ${width < theme.breakpoints.sm ? 'mx-0' : ''}`}
          >
            <Col
              xs={12}
              sm={12}
              md={6}
              lg={12}
              className={`d-flex ${width < theme.breakpoints.sm ? 'w-100' : 'w-auto'} justify-content-end resultsHeaderSortingCol`}
            >
              <div
                className={`d-flex toggleViewButtonDiv ${isMobile ? 'w-100 order-2' : 'order-1'}`}
              >
                <Button
                  type="button"
                  className={`btn text-center h-100 text-nowrap rounded-3 toggleViewButton w-100 ${isMobile ? '' : 'me-2'}`}
                  onClick={() =>
                    changeView(currentView === 'list' ? 'grid' : 'list')
                  }
                  style={{
                    backgroundColor: theme.color.lightGray,
                    color: theme.color.trueBlack,
                    border: theme.color.trueBlack,
                    paddingTop: width < theme.breakpoints.md ? '1em' : '0.5em',
                    paddingBottom:
                      width < theme.breakpoints.md ? '1em' : '0.5em',
                  }}
                  aria-label={
                    currentView === 'list'
                      ? 'Switch to grid view'
                      : 'Switch to list view'
                  }
                  data-testid={
                    currentView === 'list'
                      ? 'switch-to-grid-view-button'
                      : 'switch-to-list-view-button'
                  }
                >
                  {currentView === 'list' ? (
                    <i
                      className="bi bi-grid-3x3-gap-fill mx-2 d-inline-block"
                      style={{ color: theme.color.link }}
                    />
                  ) : (
                    <i
                      className="bi bi-list-ul mx-2 d-inline-block fw-bold"
                      style={{ color: theme.color.link }}
                    />
                  )}
                </Button>
              </div>
              <Sort />
              {width >= theme.breakpoints.sm && (
                <PageLengthDropdown className="ms-2 order-4" />
              )}
            </Col>
            {width < theme.breakpoints.sm && (
              <Col xs={12} className="mt-2 resultsHeaderPageLengthCol">
                <PageLengthDropdown className="w-100" />
              </Col>
            )}
          </Row>
        </Col>
        {isMobile && (
          <ErrorBoundary FallbackComponent={ErrorFallback}>
            <MobileSelectedFacets
              tab={tab}
              scope={searchScope[tab]}
              search={search}
              selectedSortBy={sort}
              selectedSortDirection={sortDirectionParamValue}
            />
          </ErrorBoundary>
        )}
      </Row>
      {/* If the search is an AI assisted search and the user is NOT on a mobile device, show the interpretation container at this location */}
      {isAiSearch && !isRefineSearch && !isMobile && (
        <Row className="aiAssistedSearchRefinementRow px-2">
          <Col xs={12} sm={12} md={12} lg={12} xl={12} className="my-2">
            <InterpretationContainer
              className="refineSearchWithAiButton"
              showRefineButton
            />
          </Col>
        </Row>
      )}
      <StyledHr width="100%" className="my-2 resultsHeaderHr" />
    </div>
  )
}

export default ResultsHeader
