import React from 'react'
import { Link } from 'react-router'
import { Col, Row } from 'react-bootstrap'
import styled from 'styled-components'

import { AI_REFINEMENT_PARAM } from '../../config/aiAssistedSearch/variables'
import { ICurrentSearchState } from '../../redux/slices/currentSearchSlice'
import { useAppSelector } from '../../app/hooks'
import {
  ITimelineCriteria,
  ITimelinesTransformed,
  ITimelineHalLinks,
} from '../../types/ITimelines'
import { pushClientEvent } from '../../lib/pushClientEvent'
import theme from '../../styles/theme'
import StyledDd from '../../styles/shared/DescriptionDetail'
import StyledDt from '../../styles/shared/DescriptionTerm'
import StyledResponsiveCol from '../../styles/shared/ResponsiveCol'
import { halLinkMapToLegendName } from '../../config/timeline'

const HoverableRow = styled(Row)`
  &:hover {
    background-color: ${theme.color.lightGray};
  }

  &:focus-within {
    background-color: ${theme.color.lightGray};
  }
`

interface IListRowProps {
  halLinkConfig: ITimelineHalLinks
  data: ITimelinesTransformed
  year: string
  halLink: string
  registerLink: (index: number, el: HTMLAnchorElement | null) => void
  linkIndex: number
}

const ListRow: React.FC<IListRowProps> = ({
  halLinkConfig,
  data,
  year,
  halLink,
  registerLink,
  linkIndex,
}) => {
  const asSearchState = useAppSelector(
    (searchState) => searchState.currentSearch as ICurrentSearchState,
  )
  const isAiSearch = asSearchState.isAiSearch
  const { tab } = halLinkConfig[halLink]
  const { searchParams, totalItems } = data[year][halLink] as ITimelineCriteria
  const label = halLinkMapToLegendName.get(halLink)
  return (
    <HoverableRow key={`${halLink}-${year}`} role="option" tabIndex={-1}>
      <Col xs={12} sm={12} md={6} lg={12} xl={6}>
        <StyledDt data-testid={`${year}-${halLink}-relationship`}>
          {label}
        </StyledDt>
      </Col>
      <StyledResponsiveCol xs={12} sm={12} md={6} lg={12} xl={6}>
        <StyledDd>
          <Link
            to={{
              pathname: `/view/results/${tab}`,
              search: `${searchParams}&searchLink=true&searchType=advanced&qt=${tab}${isAiSearch ? `&${AI_REFINEMENT_PARAM}=true` : ''}`,
            }}
            aria-label={`Show all ${totalItems} result${totalItems !== 1 ? 's' : ''} for ${label} in ${year}`}
            tabIndex={-1}
            ref={(el) => registerLink(linkIndex, el)}
            onClick={() =>
              pushClientEvent('Search Link', 'Selected', 'Timeline')
            }
            data-testid={`${year}-${halLink}-search-link`}
          >
            Show all {totalItems} result
            {totalItems !== 1 && `s`}
          </Link>
        </StyledDd>
      </StyledResponsiveCol>
    </HoverableRow>
  )
}

export default ListRow
