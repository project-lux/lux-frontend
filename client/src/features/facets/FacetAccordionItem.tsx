import React, { useCallback, useEffect, useState } from 'react'

import { useAppSelector } from '../../app/hooks'
import { booleanFacetNames, facetLabels } from '../../config/facets'
import { pushClientEvent } from '../../lib/pushClientEvent'
import { useGetFacetsSearchQuery } from '../../redux/api/ml_api'
import { IFacetsSelected } from '../../redux/slices/facetsSlice'
import {
  ICriteria,
  IOrderedItems,
  ISearchResults,
} from '../../types/ISearchResults'
import { IFacetsPagination } from '../../types/IFacets'
import { getEstimates } from '../../lib/parse/search/searchResultParser'
import StyledHr from '../../styles/shared/Hr'
import theme from '../../styles/theme'
import useResizeableWindow from '../../lib/hooks/useResizeableWindow'

import Checklist from './Checklist'
import FullDateInput from './FullDateInput'

interface IFacetAccordionItemProps {
  criteria: ICriteria
  tab: string
  facetName: string
  index: number
  facetQuery: ICriteria
  scope: string
  selectedFacets: Map<string, Set<string>> | null
  handleCallback: (facetName: string) => void
}

const filterFacetValues = (
  facets: IOrderedItems[],
  facetName: string,
): IOrderedItems[] => {
  // Remove null values
  let values = facets.filter((val: IOrderedItems) => val.value !== null)

  // Sort the boolean facet values so that Yes appears first in the list
  if (booleanFacetNames.has(facetName)) {
    values = Object.values(facets).sort(
      (a: IOrderedItems, b: IOrderedItems) => {
        const valA = a.value as number
        const valB = b.value as number
        return valB - valA
      },
    )
  }
  return values
}

const FacetAccordionItem: React.FC<IFacetAccordionItemProps> = ({
  criteria,
  tab,
  facetName,
  index,
  facetQuery,
  scope,
  selectedFacets,
  handleCallback,
}) => {
  const [isMobile, setIsMobile] = useState<boolean>(
    window.innerWidth < theme.breakpoints.md,
  )
  useResizeableWindow(setIsMobile)

  const [page, setPage] = useState<number>(1)
  const [facets, setFacets] = useState<IFacetsPagination>({
    requests: {},
    total: 0,
    numberOfPages: 1,
  })
  const combinedQuery = facetQuery ? { AND: [criteria, facetQuery] } : criteria

  const { data, isSuccess, isLoading, isError } = useGetFacetsSearchQuery({
    q: JSON.stringify(combinedQuery),
    facets: {},
    facetNames: facetName,
    tab,
    page,
  })

  // get the facet state to determine the previously selected facet
  const facetsState = useAppSelector(
    (state) => state.facetSelection as IFacetsSelected,
  )
  const [isFacetOpen, setIsFacetOpen] = useState<boolean>(
    facetName === facetsState.lastSelectedFacetName,
  )

  // Bootstrap opens and closes the accordion item, including closing it when another item opens,
  // so keep isFacetOpen in sync with Bootstrap's collapse events
  const collapseRef = useCallback((element: HTMLDivElement | null) => {
    if (element === null) {
      return undefined
    }
    const handleShow = (e: Event): void => {
      if (e.target === element) {
        setIsFacetOpen(true)
      }
    }
    const handleHide = (e: Event): void => {
      if (e.target === element) {
        setIsFacetOpen(false)
      }
    }
    element.addEventListener('show.bs.collapse', handleShow)
    element.addEventListener('hide.bs.collapse', handleHide)
    return () => {
      element.removeEventListener('show.bs.collapse', handleShow)
      element.removeEventListener('hide.bs.collapse', handleHide)
    }
  }, [])

  // let the parent know when this facet has no values to display
  const facetResults = data as ISearchResults | undefined
  const hasNoFacetValues =
    isError || (isSuccess && !facetResults?.orderedItems?.length)
  useEffect(() => {
    if (hasNoFacetValues) {
      handleCallback(facetName)
    }
  }, [facetName, handleCallback, hasNoFacetValues])

  // Store each page of facet values as it arrives. This runs during render whenever the response id, page, or
  // facetName changes, rather than in an effect, so the new page is shown without an extra render.
  // The response id is compared rather than the data object so that a refetch of the same request does not re-run it.
  // prevDeps starts as null so cached data is still stored on the first render.
  const dataId = facetResults?.id
  const [prevDeps, setPrevDeps] = useState<{
    dataId: string | undefined
    isSuccess: boolean
    page: number
    facetName: string
  } | null>(null)
  if (
    prevDeps === null ||
    prevDeps.dataId !== dataId ||
    prevDeps.isSuccess !== isSuccess ||
    prevDeps.page !== page ||
    prevDeps.facetName !== facetName
  ) {
    setPrevDeps({ dataId, isSuccess, page, facetName })
    const requestProperty = `call${page}`
    // While the next page is loading, data still holds the previous page, so check the page in the id
    if (isSuccess && data) {
      const { orderedItems, id } = data as ISearchResults
      if (
        !facets.requests.hasOwnProperty(requestProperty) &&
        id.includes(`page=${page}`)
      ) {
        const totalResults = getEstimates(data as ISearchResults)
        setFacets({
          requests: {
            ...facets.requests,
            [requestProperty]: filterFacetValues([...orderedItems], facetName),
          },
          total: totalResults,
          numberOfPages: Math.ceil(totalResults / 20),
        })
      }
    }
  }

  if (isLoading) {
    return <p className="px-2 py-1">Loading facet...</p>
  }

  if (isSuccess && data) {
    const { orderedItems } = data as ISearchResults
    if (
      orderedItems &&
      orderedItems.length > 0 &&
      Object.keys(facets.requests).length > 0
    ) {
      return (
        <div key={`${tab}-${facetName}`} className="accordion-item">
          <p className="accordion-header" id={`heading-${index}`}>
            <button
              onClick={() => {
                const action = isFacetOpen ? 'Close' : 'Open'
                pushClientEvent(
                  'Facets Accordion Item',
                  action,
                  `Facet ${facetLabels[facetName]}`,
                )
              }}
              className={`accordion-button ${isFacetOpen ? '' : 'collapsed'}`}
              type="button"
              data-bs-toggle="collapse"
              data-bs-target={`#collapse-${index}`}
              data-testid={`facet-accordion-${facetName}`}
              aria-expanded={isFacetOpen}
              aria-controls={`#collapse-${index}`}
            >
              {facetLabels[facetName]}
            </button>
          </p>
          <div
            ref={collapseRef}
            id={`collapse-${index}`}
            className={`accordion-collapse collapse ${
              facetName === facetsState.lastSelectedFacetName ? 'show' : ''
            }`}
            aria-labelledby={`#heading-${index}`}
            data-bs-parent={`#${tab}-facet-accordion`}
          >
            <div className="accordion-body">
              {facetName.includes('Date') ? (
                <FullDateInput
                  combinedQuery={combinedQuery}
                  criteria={criteria}
                  facetValues={facets}
                  facetSection={facetName}
                  facetQuery={facetQuery}
                  scope={scope}
                  currentTab={tab}
                  facetName={facetName}
                  lastPage={facets.numberOfPages}
                />
              ) : (
                <Checklist
                  criteria={criteria}
                  facetValues={facets}
                  facetSection={facetName}
                  facetQuery={facetQuery}
                  scope={scope}
                  selectedFacets={selectedFacets}
                  page={page}
                  lastPage={facets.numberOfPages}
                  setPage={setPage}
                  setFacets={setFacets}
                />
              )}
            </div>
          </div>
          {!isMobile && (
            <StyledHr
              color={theme.color.lightGray}
              width="100%"
              className="facetAccordionItemHr"
            />
          )}
        </div>
      )
    }
    return null
  }

  return null
}

export default FacetAccordionItem
