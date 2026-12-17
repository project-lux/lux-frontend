/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from 'react'
import { Link } from 'react-router'
import { Col, Row } from 'react-bootstrap'

import {
  AI_REFINEMENT_PARAM,
  SEARCH_TYPE_PARAM,
} from '../../config/aiAssistedSearch/variables'
import { ITimelineCriteria, ITimelineHalLinks } from '../../types/ITimelines'
import { pushClientEvent } from '../../lib/pushClientEvent'
import theme from '../../styles/theme'
import { useAppSelector } from '../../app/hooks'
import { ICurrentSearchState } from '../../redux/slices/currentSearchSlice'

interface ICustomTooltipProps {
  active: boolean
  payload: any
  halLinkConfig: ITimelineHalLinks
}

interface ITooltipLinkProps {
  obj: Record<string, any>
  tab: string
  searchQ: string
}

const TooltipLink: React.FC<ITooltipLinkProps> = ({ obj, tab, searchQ }) => {
  const [underline, setUnderline] = useState<boolean>(false)
  const asSearchState = useAppSelector(
    (searchState) => searchState.currentSearch as ICurrentSearchState,
  )
  const isAiSearch = asSearchState.isAiSearch

  return (
    <Link
      to={{
        pathname: `/view/results/${tab}`,
        search: `${searchQ}&collapseSearch=true&searchLink=true&${SEARCH_TYPE_PARAM}=advanced&qt=${tab}${isAiSearch ? `&${AI_REFINEMENT_PARAM}=true` : ''}`,
      }}
      onClick={() =>
        pushClientEvent('Search Link', 'Selected', 'Timeline Search Link')
      }
      onMouseLeave={() => setUnderline(false)}
      onMouseEnter={() => setUnderline(true)}
      state={{
        targetName: 'Timeline Search Results',
      }}
      style={{
        color: obj.fill,
        textDecoration: underline ? 'underline' : 'none',
      }}
      data-testid="graph-tooltip-search-link"
    >
      Show all {obj.value} {obj.name}
    </Link>
  )
}

const CustomTooltip: React.FC<ICustomTooltipProps> = ({
  active,
  payload,
  halLinkConfig,
}) => {
  if (active && payload && payload.length > 0) {
    return (
      <div
        style={{
          backgroundColor: theme.color.white,
          pointerEvents: 'auto',
          border: `solid 1px ${theme.color.black}`,
          borderRadius: theme.border.radius,
        }}
        className="p-2"
      >
        {payload.length > 0 ? payload[0].payload.year : 'unknown year'}
        {payload.map((obj: Record<string, any>) => {
          const halLink = obj.dataKey.replace('.totalItems', '')
          const { tab } = halLinkConfig[halLink]
          const { searchParams } = obj.payload[halLink] as ITimelineCriteria
          const rowKey = `${obj.payload.year}-${halLink}`

          return (
            <Row key={rowKey}>
              <Col>
                <TooltipLink
                  obj={obj}
                  tab={tab as string}
                  searchQ={searchParams}
                />
              </Col>
            </Row>
          )
        })}
      </div>
    )
  }

  return null
}

export default CustomTooltip
