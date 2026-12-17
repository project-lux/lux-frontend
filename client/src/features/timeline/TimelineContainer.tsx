/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useMemo, useRef, useState } from 'react'
import { Col } from 'react-bootstrap'
import styled from 'styled-components'

import { IHalLinks } from '../../types/IHalLinks'
import { useGetTimelineQuery } from '../../redux/api/ml_api'
import StyledEntityPageSection from '../../styles/shared/EntityPageSection'
import StyledDisplaySwitchButton from '../../styles/shared/DisplaySwitchButton'
import {
  ITimelineHalLinks,
  ITimelinesTransformed,
} from '../../types/ITimelines'
import TimelineParser from '../../lib/parse/timeline/TimelineParser'
import theme from '../../styles/theme'
import Hr from '../../styles/shared/Hr'

import TimelineData from './TimelineData'

interface ITimelineContainerProps {
  halLinkConfig: ITimelineHalLinks
  providedHalLinks: any
}

const StyledButtonCol = styled(Col)`
  justify-content: flex-start;

  @media (min-width: ${theme.breakpoints.sm}px) {
    justify-content: flex-end;
  }
`

const getHalLinks = (
  searchTags: IHalLinks | ITimelineHalLinks,
  providedHalLinks: any,
): Record<string, { href: string }> => {
  const filteredHalLinks: Record<string, { href: string }> = {}

  Object.keys(providedHalLinks || {}).map((link: string) =>
    Object.keys(searchTags).map((key) => {
      if (key === link) {
        filteredHalLinks[link] = { href: providedHalLinks[link].href }
      }
      return null
    }),
  )

  return filteredHalLinks
}

const TimelineContainer: React.FC<ITimelineContainerProps> = ({
  halLinkConfig,
  providedHalLinks,
}) => {
  const links = getHalLinks(halLinkConfig, providedHalLinks)
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false)
  const timelineRef = useRef<HTMLDivElement>(null)
  const [display, setDisplay] = useState<'list' | 'graph'>('graph')

  const { data, isSuccess, isError } = useGetTimelineQuery(links)

  // Derived from the query result, so it is memoized rather than stored in state
  const { timelineData, sortedTimelineYears } = useMemo<{
    timelineData: ITimelinesTransformed | null
    sortedTimelineYears: Array<string>
  }>(() => {
    if (!isSuccess || !data) {
      return { timelineData: null, sortedTimelineYears: [] }
    }
    const timeline = new TimelineParser(data)
    return {
      timelineData: timeline.getTransformedTimelineData(),
      sortedTimelineYears: timeline.getSortedTimelineYears(),
    }
  }, [data, isSuccess])
  // Checks if the element is in fullscreen
  useEffect(() => {
    const handleFullscreenChange = (): void => {
      setIsFullscreen(document.fullscreenElement === timelineRef.current)
    }

    document.addEventListener('fullscreenchange', handleFullscreenChange)

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange)
    }
  }, [])

  const setFullscreen = (): void => {
    setIsFullscreen(!isFullscreen)
    const elem = timelineRef.current
    if (isFullscreen) {
      setIsFullscreen(false)
    } else if (!isFullscreen) {
      if (elem !== null) {
        setIsFullscreen(true)
      }
    }
  }

  if (isSuccess && data) {
    if (sortedTimelineYears.length !== 0) {
      return (
        <StyledEntityPageSection
          className={`timelineContainer${isFullscreen ? 'Fullscreen' : ''} row`}
          data-testid={`timeline-container${isFullscreen ? '-fullscreen' : ''}`}
          ref={timelineRef}
        >
          <Col xs={12} sm={8} md={8} lg={8} xl={8}>
            <h2>Timeline of Related Objects/Works</h2>
          </Col>
          <StyledButtonCol
            xs={12}
            sm={4}
            md={4}
            lg={4}
            xl={4}
            className="d-flex"
          >
            <div className="h-50">
              <StyledDisplaySwitchButton
                onClick={() =>
                  setDisplay(display === 'graph' ? 'list' : 'graph')
                }
                role="button"
                aria-label={`Switch to timeline ${
                  display === 'graph' ? 'list' : 'graph'
                }`}
                data-testid={`view-${display === 'graph' ? 'list' : 'graph'}-button`}
              >
                <i
                  className={`bi ${
                    display === 'graph' ? 'bi-list-ul' : 'bi-bar-chart-line'
                  }`}
                  style={{ fontSize: '1.5rem' }}
                />
              </StyledDisplaySwitchButton>
              <StyledDisplaySwitchButton
                onClick={() => setFullscreen()}
                role="button"
                aria-label={
                  isFullscreen
                    ? 'Minimize the viewport'
                    : 'Expand to fullscreen'
                }
                data-testid={
                  isFullscreen
                    ? 'minimize-timeline-container-button'
                    : 'fullscreen-timeline-container-button'
                }
              >
                <i
                  className={`bi ${
                    isFullscreen ? 'bi-fullscreen-exit' : 'bi-arrows-fullscreen'
                  }`}
                  style={{ fontSize: '1.5rem' }}
                />
              </StyledDisplaySwitchButton>
            </div>
          </StyledButtonCol>
          <Col xs={12}>
            <Hr $hiddenOnDesktop width="100%" className="mb-2" />
          </Col>
          <Col xs={12} style={{ height: '90%' }}>
            <TimelineData
              display={display}
              sortedKeys={sortedTimelineYears}
              transformedData={timelineData}
              halLinkConfig={halLinkConfig}
            />
          </Col>
        </StyledEntityPageSection>
      )
    }
  }

  if (isError) {
    return null
  }

  return null
}

export default TimelineContainer
