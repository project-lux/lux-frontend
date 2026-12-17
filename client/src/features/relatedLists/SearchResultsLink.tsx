import React from 'react'
import { Link } from 'react-router'

import { AI_REFINEMENT_PARAM } from '../../config/aiAssistedSearch/variables'
import { formatHalLink } from '../../lib/parse/search/queryParser'
import { ISearchResults } from '../../types/ISearchResults'
import { getEstimates } from '../../lib/parse/search/searchResultParser'
import { searchScope } from '../../config/searchTypes'
import { getAllParamsFromHalLink } from '../../lib/parse/search/halLinkHelper'
import { pushClientEvent } from '../../lib/pushClientEvent'
import { ICurrentSearchState } from '../../redux/slices/currentSearchSlice'
import { useAppSelector } from '../../app/hooks'

interface ISearchResultsLinkProps {
  data: ISearchResults
  eventTitle: string
  url: string
  scope?: string
  additionalLinkText?: string
  className?: string
}

const SearchResultsLink: React.FC<ISearchResultsLinkProps> = ({
  data,
  url,
  eventTitle,
  scope,
  additionalLinkText = '',
  className = 'searchResultsLink',
}) => {
  const asSearchState = useAppSelector(
    (searchState) => searchState.currentSearch as ICurrentSearchState,
  )
  const isAiSearch = asSearchState.isAiSearch
  const estimate = getEstimates(data)
  const newScope = scope !== undefined ? scope : 'objects'
  const resultsEndpoint = searchScope[newScope]

  const params = getAllParamsFromHalLink(url, 'search')
  const sort = new URLSearchParams(params).get('sort')

  const linkLabel = `Show all ${estimate} ${additionalLinkText} result${
    estimate !== 1 ? 's' : ''
  }`
  const searchQ = formatHalLink(url, searchScope[newScope])
  const searchString = `${searchQ}&searchLink=true&searchType=advanced${
    sort !== null ? `&${resultsEndpoint[0]}s=${sort}` : ''
  }&qt=${newScope}${isAiSearch ? `&${AI_REFINEMENT_PARAM}=true` : ''}`

  return (
    <Link
      className={className}
      to={{
        pathname: `/view/results/${newScope}`,
        search: searchString,
      }}
      onClick={() => pushClientEvent('Search Link', 'Selected', eventTitle)}
      data-testid="search-related-list-link"
    >
      {linkLabel}
    </Link>
  )
}

export default SearchResultsLink
