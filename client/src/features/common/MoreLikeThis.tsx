import React, { useState } from 'react'
import { Carousel, Col, Row } from 'react-bootstrap'
import styled from 'styled-components'

import { useGetSearchRelationshipQuery } from '../../redux/api/ml_api'
import { ISearchResults } from '../../types/ISearchResults'
import ILinks from '../../types/data/ILinks'
import StyledEntityPageSection from '../../styles/shared/EntityPageSection'
import StyledDisplaySwitchButton from '../../styles/shared/DisplaySwitchButton'
import { pushClientEvent } from '../../lib/pushClientEvent'
import PersonSnippet from '../results/PersonSnippet'
import PlaceSnippet from '../results/PlaceSnippet'
import ConceptSnippet from '../results/ConceptSnippet'
import EventSnippet from '../results/EventSnippet'

export const MORE_LIKE_THIS_PAGE_SIZE = 5
export const MORE_LIKE_THIS_PAGES = 5

export type MoreLikeThisScope = 'agent' | 'place' | 'concept' | 'event'

const snippets: Record<
  MoreLikeThisScope,
  React.FC<{ uri: string; view: string; showParentOnly?: boolean }>
> = {
  agent: PersonSnippet,
  place: PlaceSnippet,
  concept: ConceptSnippet,
  event: EventSnippet,
}

const StyledButtonCol = styled(Col)`
  display: flex;
  justify-content: flex-end;
  align-items: center;
`

/**
 * The HAL link to the search for records similar to one in the given scope
 * @param {MoreLikeThisScope} scope the search scope of the current record
 * @returns {string}
 */
export const moreLikeThisHalLink = (scope: MoreLikeThisScope): string =>
  `lux:${scope}MoreLikeThis`

interface IProps {
  uri: string
  scope: MoreLikeThisScope
  links?: ILinks
}

/**
 * Carousel of records similar to the current one, from the search in the
 * record's lux:<scope>MoreLikeThis HAL link. Results are shown as
 * grid-view result cards, MORE_LIKE_THIS_PAGE_SIZE to a slide, for up to
 * MORE_LIKE_THIS_PAGES slides.
 * @param {string} uri the URI of the current record
 * @param {MoreLikeThisScope} scope the search scope of the current record
 * @param {ILinks} links the HAL links of the current record
 * @returns {JSX.Element | null}
 */
const MoreLikeThis: React.FC<IProps> = ({ uri, scope, links }) => {
  const [activeIndex, setActiveIndex] = useState<number>(0)
  // Only slides that have been shown are rendered, so each card's record is
  // not fetched until its slide is reached.
  const [visited, setVisited] = useState<Set<number>>(new Set([0]))

  const halLink: string | undefined = links?.[moreLikeThisHalLink(scope)]?.href

  const { data, isSuccess } = useGetSearchRelationshipQuery(
    {
      uri: halLink,
      pageLength: MORE_LIKE_THIS_PAGE_SIZE * MORE_LIKE_THIS_PAGES,
    },
    { skip: halLink === undefined },
  )

  if (halLink === undefined) {
    return null
  }

  if (!isSuccess || !data || !('orderedItems' in data)) {
    return null
  }

  const items = (data as ISearchResults).orderedItems
    .filter((item) => item.id !== uri)
    .slice(0, MORE_LIKE_THIS_PAGE_SIZE * MORE_LIKE_THIS_PAGES)
  if (items.length === 0) {
    return null
  }

  const pages: Array<typeof items> = []
  for (let i = 0; i < items.length; i += MORE_LIKE_THIS_PAGE_SIZE) {
    pages.push(items.slice(i, i + MORE_LIKE_THIS_PAGE_SIZE))
  }

  const goTo = (index: number): void => {
    setActiveIndex(index)
    setVisited((prev) => new Set(prev).add(index))
    pushClientEvent('More Like This', 'Selected', `Page ${index + 1}`)
  }

  const Snippet = snippets[scope]

  return (
    <StyledEntityPageSection
      className="row moreLikeThisContainer"
      data-testid="more-like-this-container"
    >
      <Col xs={8}>
        <h2>More Like This</h2>
      </Col>
      {pages.length > 1 && (
        <StyledButtonCol xs={4}>
          <StyledDisplaySwitchButton
            onClick={() => goTo(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Show previous similar records"
            data-testid="more-like-this-previous"
          >
            <i className="bi bi-chevron-left" />
          </StyledDisplaySwitchButton>
          <span aria-live="polite" data-testid="more-like-this-page">
            {activeIndex + 1} of {pages.length}
          </span>
          <StyledDisplaySwitchButton
            onClick={() => goTo(activeIndex + 1)}
            disabled={activeIndex === pages.length - 1}
            aria-label="Show next similar records"
            data-testid="more-like-this-next"
          >
            <i className="bi bi-chevron-right" />
          </StyledDisplaySwitchButton>
        </StyledButtonCol>
      )}
      <Col xs={12} className="mt-2">
        <Carousel
          activeIndex={activeIndex}
          onSelect={goTo}
          controls={false}
          indicators={false}
          interval={null}
          touch
          wrap={false}
        >
          {pages.map((page, ind) => (
            <Carousel.Item key={`more-like-this-page-${ind}`}>
              {(visited.has(ind) || ind === activeIndex) && (
                <Row xs={2} sm={3} md={5} className="g-3">
                  {page.map((item) => (
                    <Snippet
                      key={item.id}
                      uri={item.id}
                      view="grid"
                      showParentOnly
                    />
                  ))}
                </Row>
              )}
            </Carousel.Item>
          ))}
        </Carousel>
      </Col>
    </StyledEntityPageSection>
  )
}

export default MoreLikeThis
