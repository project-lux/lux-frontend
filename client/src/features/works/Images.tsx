import React from 'react'

import { useGetSearchRelationshipQuery } from '../../redux/api/ml_api'
import IEntity from '../../types/data/IEntity'
import EntityParser from '../../lib/parse/data/EntityParser'
import { carriedBy } from '../../config/worksSearchTags'
import StyledEntityPageSection from '../../styles/shared/EntityPageSection'
import config from '../../config/config'
import IiifImageViewer from '../common/IiifImageViewer'
import WikiDataImageViewer from '../common/WikiDataImageViewer'

interface IImagesProps {
  entity: IEntity
}

/**
 * If an IIIF manifest is available from the document, feed it to a IIIF viewer.
 * If a WikiMedia Commons image is available, show it using a IIIF viewer.
 * Otherwise, show nothing.
 */
const Images: React.FC<IImagesProps> = ({ entity }) => {
  const element = new EntityParser(entity)
  const elementCarriedByQuery = element.getHalLink(carriedBy.halLinkName)
  const skip = elementCarriedByQuery === null
  const { data, isSuccess, isLoading, isError } = useGetSearchRelationshipQuery(
    {
      uri: elementCarriedByQuery!,
    },
    {
      skip,
    },
  )

  // If there are no HAL links
  if (skip) {
    return <WikiDataImageViewer entity={entity} />
  }

  if (isError && !config.env.luxEnv.includes('production')) {
    return <h2>We encountered an error retrieving the item</h2>
  }

  if (isLoading) {
    return (
      <StyledEntityPageSection>
        <h2>Loading...</h2>
      </StyledEntityPageSection>
    )
  }

  if (isSuccess && data && data.orderedItems.length > 0) {
    const { orderedItems } = data
    const [item] = orderedItems

    return <IiifImageViewer uri={item.id} />
  }

  return null
}

export default Images
