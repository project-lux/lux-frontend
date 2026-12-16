/* eslint-disable @typescript-eslint/no-explicit-any */
import { createApi } from '@reduxjs/toolkit/query/react'

import { ISearchParams, IItemParams } from '../../types/IMlApiParams'
import { ISearchResults, ISearchResultsError } from '../../types/ISearchResults'
import { IRelatedListEntryTransformed } from '../../types/IRelatedLists'
import { transformRelatedListResults } from '../../lib/parse/search/relatedListsParser'
import { getDataApiBaseUrl } from '../../config/config'
import { buildSearchRequestUrl } from '../../lib/parse/search/buildSearchUrl'
import IEntity from '../../types/data/IEntity'
import { replaceBaseUrl } from '../../lib/parse/data/helper'
import { IAdvancedSearchConfigResponse } from '../../types/IAdvancedSearchConfigResponse'
import { searchScope } from '../../config/searchTypes'
import { getTimelines } from '../../lib/util/fetchTimeline'
import { getCollections } from '../../lib/util/collectionHelper'
import { getItems } from '../../lib/util/fetchItems'
import { getEstimatesRequests } from '../../lib/parse/search/estimatesParser'
import { getAncestors } from '../../lib/util/fetchArchiveAncestors'

import { baseQuery } from './baseQuery'
import { IStats } from './returnTypes'

export const mlApi: any = createApi({
  reducerPath: 'mlApi',
  baseQuery: baseQuery(getDataApiBaseUrl),
  tagTypes: ['Results', 'Item', 'Items', 'Estimates'],
  endpoints: (builder) => ({
    search: builder.query<ISearchResults | ISearchResultsError, ISearchParams>({
      query: (searchParams) => ({
        url: buildSearchRequestUrl(searchParams),
        method: 'GET',
      }),
      providesTags: ['Results'],
    }),
    getFacetsSearch: builder.query<
      ISearchResults | ISearchResultsError,
      ISearchParams
    >({
      query: (searchParams) => {
        const { q, facetNames, tab, page } = searchParams
        const urlParams = new URLSearchParams()

        urlParams.set('q', q)

        let scope = ''
        if (tab !== undefined) {
          scope = searchScope[tab]
        }
        if (facetNames !== undefined) {
          urlParams.set('name', facetNames)
          if (facetNames.includes('Date')) {
            urlParams.set('sort', 'asc')
          }
        }
        if (page !== undefined) {
          urlParams.set('page', page !== 0 ? page.toString() : '1')
        }

        return {
          url: `api/facets/${scope}?${urlParams.toString()}`,
          method: 'GET',
        }
      },
    }),
    getItem: builder.query<IEntity, IItemParams>({
      query: (itemUri) => {
        const { uri, profile } = itemUri
        let profileParam = ''
        if (profile !== undefined) {
          profileParam = `?profile=${profile}`
        }
        return {
          url: `data/${uri}${profileParam}`,
          method: 'GET',
        }
      },
      providesTags: ['Item'],
    }),
    getItems: builder.query<any, { uris: Array<string>; profile?: string }>({
      queryFn({ uris, profile }) {
        return getItems(uris, profile)
      },
      providesTags: ['Items'],
    }),
    getName: builder.query<IEntity, IItemParams>({
      query: (itemUri) => ({
        url: `data/${itemUri.uri}?profile=name`,
        method: 'GET',
      }),
    }),
    // Returns ISearchResults type
    getSearchRelationship: builder.query<
      ISearchResults,
      {
        uri: string
        page?: string
        pageLength?: number
      }
    >({
      query: (queryParams) => {
        const { uri, page, pageLength } = queryParams
        const halLink = replaceBaseUrl(uri)
        let pageParam = ''
        if (page !== undefined) {
          pageParam = `&page=${page}`
        }
        if (pageLength !== undefined) {
          pageParam += `&pageLength=${pageLength}`
        }
        return {
          url: `${halLink}${pageParam}`,
          method: 'GET',
        }
      },
    }),
    getTimeline: builder.query<any, Record<string, { href: string }>>({
      queryFn(halLinks) {
        return getTimelines(halLinks)
      },
    }),
    getCollection: builder.query<
      any,
      { entity: IEntity; aatClassification: string }
    >({
      queryFn({ entity, aatClassification }) {
        return getCollections(entity, aatClassification)
      },
    }),
    getAdvancedSearchConfig: builder.query<IAdvancedSearchConfigResponse, void>(
      {
        query: () => ({
          url: `api/advanced-search-config`,
          method: 'GET',
        }),
      },
    ),
    getTranslateKeywordSearch: builder.query<
      ISearchResults | ISearchResultsError,
      {
        searchString: string
        isAiSearch: boolean
        scope: string
      }
    >({
      query: ({ searchString, isAiSearch, scope }) => {
        const urlParams = new URLSearchParams()
        urlParams.set('q', searchString)

        return {
          url: `api/${isAiSearch ? 'ai-' : ''}translate/${scope}?${urlParams.toString()}`,
          method: 'GET',
        }
      },
    }),
    getStats: builder.query<IStats, void>({
      query: () => ({
        url: `api/stats`,
        method: 'GET',
      }),
    }),
    getRelatedLists: builder.query<
      IRelatedListEntryTransformed | null,
      { url: string }
    >({
      query: ({ url }) => {
        const halLink = replaceBaseUrl(url)
        return {
          url: halLink,
          method: 'GET',
        }
      },
      transformResponse: (
        response: ISearchResults,
      ): IRelatedListEntryTransformed | null => {
        const { orderedItems, next } = response
        if (orderedItems.length > 0) {
          return {
            next,
            results: transformRelatedListResults(orderedItems),
          }
        }
        return null
      },
    }),
    getEstimates: builder.query<
      any,
      {
        searchType: 'advanced' | 'simple'
        facetRequest: boolean
        qt: string
        params: Record<string, string> | string
        isSwitchToSimpleSearch: boolean
        isCurrentSearchKeywordSearch: boolean
      }
    >({
      queryFn({
        searchType,
        facetRequest,
        qt,
        params,
        isSwitchToSimpleSearch,
      }) {
        return getEstimatesRequests(
          searchType,
          facetRequest,
          params,
          qt,
          isSwitchToSimpleSearch,
        )
      },
      providesTags: ['Estimates'],
    }),
    getAncestors: builder.query<
      any,
      {
        entities: Array<{
          entity: IEntity
          currentPageWithinParentResultsHalLink: null | string
        }>
      }
    >({
      queryFn: async ({ entities }) => {
        try {
          const ancestors = await getAncestors(entities)
          return { data: ancestors }
        } catch (error) {
          // Catch any errors and return them as an object with an `error` field
          return { error }
        }
      },
    }),
  }),
})

export const {
  useGetAdvancedSearchConfigQuery,
  useGetAncestorsQuery,
  useGetCollectionQuery,
  useGetEstimatesQuery,
  useGetFacetsSearchQuery,
  useGetItemQuery,
  useGetItemsQuery,
  useGetNameQuery,
  useGetRelatedListsQuery,
  useGetSearchRelationshipQuery,
  useGetStatsQuery,
  useGetTimelineQuery,
  useGetTranslateKeywordSearchQuery,
  useSearchQuery,
} = mlApi
