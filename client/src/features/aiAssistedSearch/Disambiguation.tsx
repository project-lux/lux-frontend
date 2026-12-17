import React from 'react'
import { Link, useLocation } from 'react-router'
import { Col, Row } from 'react-bootstrap'
import styled from 'styled-components'

import {
  AI_REFINEMENT_PARAM,
  SEARCH_TYPE_PARAM,
} from '../../config/aiAssistedSearch/variables'
import { scopeToTabTranslation } from '../../config/searchTypes'
import IAiDisambiguation from '../../types/ai/IAiDisambiguation'
import theme from '../../styles/theme'
import AiDisambigationParser from '../../lib/ai/AiDisambigationParser'
import { pushClientEvent } from '../../lib/pushClientEvent'

import KeywordSearchLink from './KeywordSearchLink'
import InterpretationRow from './InterpretationRow'
import AiInfoPopover from './AiInfoPopover'

const StyledDisambiguation = styled(Row)<{ $width?: number }>`
  width: ${(props): string =>
    props.$width === undefined ? '100%' : `${props.$width}px`};
  border: solid 1px #979797;
  border-top: 0;
  border-top-left-radius: 0px;
  border-top-right-radius: 0px;
  border-bottom-right-radius: ${theme.searchBox.borderRadiusMobile};
  border-bottom-left-radius: ${theme.searchBox.borderRadiusMobile};
  position: absolute;
  z-index: 1000;
  background-color: white;
  margin-top: -${theme.searchBox.borderRadiusMobile};
  padding-top: ${theme.searchBox.borderRadiusMobile};

  @media (min-width: ${theme.breakpoints.md}px) {
    margin-top: -${theme.searchBox.borderRadius};
    padding-top: ${theme.searchBox.borderRadius};
  }

  &.refinementDisambiguation {
    top: 85%;
    left: 0;
    width: 100%;
    margin-top: 0;
    padding-top: 0;
    margin-left: 0px;
  }
`

interface IDisambiguationProps {
  aiDisambiguation: Array<IAiDisambiguation>
  className: string
  resetDisambiguation: () => void
  width?: number
}

const Disambiguation: React.FC<IDisambiguationProps> = ({
  aiDisambiguation,
  className,
  resetDisambiguation,
  width,
  // generateNewSuggestions,
}) => {
  const { search } = useLocation()
  const urlParams = new URLSearchParams(search)
  const lineHeight = { lineHeight: '1.5rem' }

  // const handleGenerateNewSuggestions = (
  //   event: React.FormEvent<HTMLFormElement>,
  // ): void => {
  //   generateNewSuggestions(event)
  //   resetDisambiguation()
  // }

  const handleDisambiguationLinkClick = (): void => {
    pushClientEvent('Search Link', 'Selected', 'Disambiguation')
    resetDisambiguation()
  }

  return (
    <StyledDisambiguation className={className} $width={width}>
      <Col xs={12} className="mt-3 d-flex justify-content-start">
        <p className="mb-0 me-1 fw-semibold">Keyword Search</p>{' '}
        <AiInfoPopover
          buttonColor={theme.color.link}
          popoverText="Select for a broad set of results"
          id="keyword-search-popover"
          ariaLabel="Learn more about Keyword Search"
        />
      </Col>
      <Col xs={12} className="mb-3 d-flex justify-content-start">
        <KeywordSearchLink
          keywordSearchFromDisambiguation={aiDisambiguation[0]}
          resetDisambiguation={resetDisambiguation}
        />
      </Col>
      <Col xs={12} className="d-flex justify-content-start">
        <p className="mb-0 me-1 fw-semibold">
          <i
            className="bi bi-stars"
            style={{ color: theme.color.primary.blue }}
          />
          AI-Assisted Suggestions
        </p>{' '}
        <AiInfoPopover
          buttonColor={theme.color.link}
          popoverText="Select a suggestion to run that search. Suggestions may return zero results."
          id="ai-assisted-suggestions-popover"
          ariaLabel="Learn more about AI-Assisted Suggestions"
        />
      </Col>
      <Col xs={12} className="mt-2 d-flex justify-content-start">
        <Row as="ul" className="list-unstyled mb-0">
          {aiDisambiguation.slice(1).map((queryData, ind) => {
            const newTab =
              scopeToTabTranslation[queryData.query._scope as string]
            const newUrlParams = AiDisambigationParser.getUrlParams(
              search,
              queryData.query,
              queryData.natural,
              newTab,
              false,
              urlParams.get(SEARCH_TYPE_PARAM) || 'advanced',
              urlParams.get(AI_REFINEMENT_PARAM) === 'true',
            )
            const colKey = queryData.natural.split(' ').join('-')

            return (
              <Col as="li" xs={12} key={`${colKey}-${ind}`} className="mb-2">
                <Row>
                  <Col xs={12} style={lineHeight}>
                    <Link
                      to={{
                        pathname: `/view/results/${newTab}`,
                        search: newUrlParams.toString(),
                      }}
                      className="fw-medium"
                      onClick={(): void => handleDisambiguationLinkClick()}
                      data-testid={`disambiguation-search-link-${ind}`}
                    >
                      {queryData.natural}
                    </Link>
                  </Col>
                  <Col xs={12} style={lineHeight}>
                    <InterpretationRow disambiguation={queryData} />
                  </Col>
                </Row>
              </Col>
            )
          })}
        </Row>
      </Col>
      {/* <Col
        xs={12}
        className="py-2 d-flex justify-content-center"
        style={{ borderTop: `2px solid ${theme.color.lightGray}` }}
      >
        <Button
          variant="link"
          className="fw-medium"
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          onClick={(event: any): void => handleGenerateNewSuggestions(event)}
        >
          Generate New Suggestions
        </Button>
      </Col> */}
    </StyledDisambiguation>
  )
}

export default Disambiguation
