import { cloneDeep } from 'lodash'

import { facetSearchTerms } from '../../config/facets'
import { ICriteria } from '../../types/ISearchResults'
import { getParamPrefix } from '../util/params'

/**
 * Returns a copy of the facet query with the target facet removed.
 * The given facetQuery is not modified, as it is passed in from component props.
 * @returns {ICriteria | null} the updated copy, or null if no facets remain
 */
export const removeFacetFromQuery = (
  targetFacet: string,
  targetValue: string | number,
  facetQuery: ICriteria,
  scope: string,
): ICriteria | null => {
  if (Object.keys(facetQuery).includes('AND')) {
    // deep copy so removing facets below does not modify the caller's object
    const newQuery = cloneDeep(facetQuery)
    const facetToSearchTerm =
      facetSearchTerms[scope as keyof typeof facetSearchTerms]

    let targetSearchTerm = null
    let idFacet = null

    if (facetToSearchTerm.hasOwnProperty(targetFacet)) {
      ;({ searchTermName: targetSearchTerm, idFacet } =
        facetToSearchTerm[targetFacet as keyof typeof facetToSearchTerm])
    }
    const { AND } = newQuery

    for (let i = AND.length - 1; i >= 0; i -= 1) {
      const searchObj = AND[i]
      console.log(searchObj)

      for (const searchTerm of Object.keys(searchObj)) {
        if (targetFacet === 'itemResponsibleCollections') {
          const searchObjKeys = Object.keys(searchObj)
          if (
            searchObjKeys.includes('memberOf') &&
            searchObj.memberOf.id === targetValue
          ) {
            AND.splice(i, 1)
          }
        } else if (
          targetFacet === 'itemResponsibleUnits' ||
          targetFacet === 'setResponsibleUnits'
        ) {
          if (searchObj.memberOf) {
            const { memberOf } = searchObj
            const memberOfKeys = Object.keys(memberOf)
            if (memberOfKeys.includes('curatedBy')) {
              const { curatedBy } = memberOf
              const curatedByKeys = Object.keys(curatedBy)
              if (curatedByKeys.includes('OR')) {
                const { OR } = curatedBy
                if (Array.isArray(OR) && OR.length > 0) {
                  for (const obj of OR) {
                    const keys = Object.keys(obj)
                    if (keys.includes('id') && obj.id === targetValue) {
                      AND.splice(i, 1)
                    }
                  }
                }
              }
            }
          }
        } else if (
          targetFacet === 'itemResponsibleCollections' ||
          targetFacet === 'setResponsibleCollections'
        ) {
          if (searchObj.memberOf) {
            const { memberOf } = searchObj
            const memberOfKeys = Object.keys(memberOf)
            if (memberOfKeys.includes('id') && memberOf.id === targetValue) {
              AND.splice(i, 1)
            }
          }
        } else if (searchTerm === targetSearchTerm) {
          if (searchTerm.includes('Date')) {
            AND.splice(i, 1)
          } else if (idFacet) {
            if (searchObj[searchTerm].id === targetValue) {
              AND.splice(i, 1)
            }
          } else if (searchObj[searchTerm] === targetValue) {
            AND.splice(i, 1)
          }
        }
      }
    }
    if (AND.length === 0) {
      return null
    }
    return newQuery
  }
  return null
}

export const removeFacet = (
  targetFacet: string,
  targetValue: string | number,
  search: string,
  facetQuery: ICriteria,
  scope: string,
  tab: string,
): string => {
  const paramPrefix = getParamPrefix(tab)
  const newQuery = removeFacetFromQuery(
    targetFacet,
    targetValue,
    facetQuery,
    scope,
  )

  const searchParams = new URLSearchParams(search)
  if (newQuery === null) {
    searchParams.delete(`${paramPrefix}f`)
  } else {
    searchParams.set(`${paramPrefix}f`, JSON.stringify(newQuery))
  }
  searchParams.set('page', '1')
  return searchParams.toString()
}

export const removeSorting = (search: string, tab: string): string => {
  const paramPrefix = getParamPrefix(tab)

  const searchParams = new URLSearchParams(search)
  searchParams.delete(`${paramPrefix}s`)
  return searchParams.toString()
}
