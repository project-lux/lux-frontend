import React, { useState } from 'react'
import { Col } from 'react-bootstrap'

import StyledEntityPageSection from '../../styles/shared/EntityPageSection'
import IEntity from '../../types/data/IEntity'
import ObjectParser from '../../lib/parse/data/ObjectParser'
import WorksSnippet from '../results/WorksSnippet'
import theme from '../../styles/theme'
import LuxOverlay from '../common/LuxOverlay'
import useResizeableWindow from '../../lib/hooks/useResizeableWindow'
import StyledHr from '../../styles/shared/Hr'

interface ICarriesProps {
  entity: IEntity
  defaultLength?: number
}

const Carries: React.FC<ICarriesProps> = ({ entity, defaultLength = 5 }) => {
  const [isMobile, setIsMobile] = useState<boolean>(
    window.innerWidth < theme.breakpoints.md,
  )
  useResizeableWindow(setIsMobile)
  const [displayLength, setDisplayLength] = useState<number>(defaultLength)

  const object = new ObjectParser(entity)
  const works = object.getWorks()
  const digitallyCarries = object.getDigitallyCarries()
  const digitallyShows = object.getDigitallyShows()
  const carries = [...works, ...digitallyCarries, ...digitallyShows]
  const carriesLength = carries.length

  if (carriesLength === 0) {
    return null
  }

  return (
    <StyledEntityPageSection className="row" data-testid="carries-container">
      <Col xs={12}>
        <span className="d-flex flex-wrap">
          <h2>This Object includes the following Works</h2>
          <LuxOverlay />
        </span>
        {isMobile && <StyledHr width="100%" />}
      </Col>
      {/* uri is not needed in this case */}
      {carries.slice(0, displayLength).map((work) => (
        <div key={work} className="col-12">
          <WorksSnippet uri={work} view="list" />
        </div>
      ))}
      <div className="col-12 mt-2">
        {displayLength < carriesLength && (
          <button
            type="button"
            className="btn btn-link show-more fs-5"
            onClick={() => setDisplayLength(carriesLength)}
            data-testid="carries-show-all"
            style={{ color: theme.color.primary.blue }}
          >
            Show All
          </button>
        )}
        {displayLength > defaultLength && (
          <button
            type="button"
            className="btn btn-link show-less fs-5"
            onClick={() => setDisplayLength(defaultLength)}
            data-testid="carries-show-less"
            style={{ color: theme.color.primary.blue }}
          >
            Show Less
          </button>
        )}
      </div>
    </StyledEntityPageSection>
  )
}

export default Carries
