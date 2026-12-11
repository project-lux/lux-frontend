import {
  ITimelineCriteria,
  ITimelinesTransformed,
  IYearRowIndexes,
} from '../../../types/ITimelines'
import { halLinkMapToLegendName } from '../../../config/timeline'

import TimelineParser from './TimelineParser'

/**
 * Returns the relationships (HAL links) that have items in a year, leaving out
 * the "total" and "criteria" keys. When selectedRelationships is given, only
 * relationships in that selection are returned.
 * @param {ITimelinesTransformed} data; the transformed timeline data
 * @param {string} year; the year to get the relationships for
 * @param {Array<string>} selectedRelationships; optional, the relationships selected in the filters. If omitted, every relationship in the year is returned
 * @returns {Array<string>}
 */
export const getRenderedHalLinks = (
  data: ITimelinesTransformed,
  year: string,
  selectedRelationships?: Array<string>,
): Array<string> =>
  Object.keys(data[year]).filter(
    (halLink) =>
      halLink !== 'total' &&
      halLink !== 'criteria' &&
      (selectedRelationships === undefined ||
        selectedRelationships.includes(halLink)),
  )

/**
 * Gives every link in the timeline list a position, counting through the years
 * in order, so the list can move keyboard focus between links.
 * @param {Array<string>} years; the years shown in the list, in order
 * @param {ITimelinesTransformed} data; the transformed timeline data
 * @param {Array<string>} selectedRelationships; optional, the relationships selected in the filters. If omitted, every relationship is counted
 * @returns {{ totalLinks: number, yearRows: Record<string, IYearRowIndexes> }}
 */
export const calculateRowIndexes = (
  years: Array<string>,
  data: ITimelinesTransformed,
  selectedRelationships?: Array<string>,
): {
  totalLinks: number
  yearRows: Record<string, IYearRowIndexes>
} => {
  let nextLinkIndex = 0
  const yearRows: Record<string, IYearRowIndexes> = {}

  years.forEach((year) => {
    const linkIndexes: Record<string, number> = {}

    getRenderedHalLinks(data, year, selectedRelationships).forEach(
      (halLink) => {
        linkIndexes[halLink] = nextLinkIndex
        nextLinkIndex += 1
      },
    )

    yearRows[year] = {
      linkIndexes,
    }
  })

  return {
    totalLinks: nextLinkIndex,
    yearRows,
  }
}

/**
 * Returns every relationship that has items anywhere in the timeline, in the
 * same order as the graph legend. Relationships without a legend name come last.
 * @param {ITimelinesTransformed} data; the transformed timeline data
 * @returns {Array<string>}
 */
export const getTimelineRelationships = (
  data: ITimelinesTransformed,
): Array<string> => {
  const usedHalLinks = new Set(
    Object.keys(data).flatMap((year) => getRenderedHalLinks(data, year)),
  )
  const legendOrder = Array.from(halLinkMapToLegendName.keys())
  return [
    ...legendOrder.filter((halLink) => usedHalLinks.has(halLink)),
    ...Array.from(usedHalLinks).filter(
      (halLink) => !legendOrder.includes(halLink),
    ),
  ]
}

/**
 * Returns the number of items in a year, counting only the selected relationships.
 * @param {ITimelinesTransformed} data; the transformed timeline data
 * @param {string} year; the year to total
 * @param {Array<string>} selectedRelationships; the relationships selected in the filters
 * @returns {number} the item count for the year, or 0 if the year has no data
 */
export const getFilteredYearTotal = (
  data: ITimelinesTransformed,
  year: string,
  selectedRelationships: Array<string>,
): number => {
  if (!data.hasOwnProperty(year)) {
    return 0
  }
  const selectedHalLinks = getRenderedHalLinks(
    data,
    year,
    selectedRelationships,
  )
  // use the stored total when nothing in this year is filtered out
  if (selectedHalLinks.length === getRenderedHalLinks(data, year).length) {
    return data[year].total
  }
  return selectedHalLinks.reduce(
    (total, halLink) =>
      total + (data[year][halLink] as ITimelineCriteria).totalItems,
    0,
  )
}

/**
 * Adds a relationship to the selection, or removes it if it is already selected.
 * Does not change the arrays passed in.
 * @param {Array<string>} relationships; every relationship in the timeline, in legend order
 * @param {Array<string>} selectedRelationships; the relationships currently selected
 * @param {string} halLink; the relationship to add or remove
 * @returns {Array<string>}
 */
export const toggleRelationship = (
  relationships: Array<string>,
  selectedRelationships: Array<string>,
  halLink: string,
): Array<string> =>
  selectedRelationships.includes(halLink)
    ? selectedRelationships.filter((selected) => selected !== halLink)
    : relationships.filter(
        (relationship) =>
          relationship === halLink ||
          selectedRelationships.includes(relationship),
      )

/**
 * Checks a year typed into a timeline filter field and finds its position in
 * the years array. The year must be a whole number, be in the timeline, and
 * not cross the other end of the range.
 * @param {string} value; the text the user entered
 * @param {Array<string>} years; every year in the timeline, in order
 * @param {'start' | 'end'} field; which end of the range is being edited
 * @param {number} otherIndex; the index in years of the other end of the range
 * @returns {{ index: number, error: null } | { index: null, error: string }}
 */
export const validateYearInput = (
  value: string,
  years: Array<string>,
  field: 'start' | 'end',
  otherIndex: number,
): { index: number; error: null } | { index: null; error: string } => {
  const showEras = TimelineParser.showYearEra(years)
  const getYearLabel = (year: string): string =>
    showEras ? TimelineParser.getYearWithLabel(year) : year
  const trimmed = value.trim()

  if (trimmed === '') {
    return { index: null, error: 'Enter a year.' }
  }
  if (!/^-?\d+$/.test(trimmed)) {
    return {
      index: null,
      error: showEras
        ? 'Enter a whole number. Use a minus sign for B.C.E. years, for example -500.'
        : 'Enter a whole number, for example 1950.',
    }
  }

  // normalize leading zeros and "-0" so the value matches the stored years
  const year = String(parseInt(trimmed, 10))
  const index = years.indexOf(year)
  if (index === -1) {
    const lastYear = getYearLabel(years[years.length - 1])
    // era labels already end in a full stop
    const ending = lastYear.endsWith('.') ? '' : '.'
    return {
      index: null,
      error: `Enter a year from ${getYearLabel(years[0])} to ${lastYear}${ending}`,
    }
  }
  if (field === 'start' && index > otherIndex) {
    return {
      index: null,
      error: `The start year must be ${getYearLabel(years[otherIndex])} or earlier.`,
    }
  }
  if (field === 'end' && index < otherIndex) {
    return {
      index: null,
      error: `The end year must be ${getYearLabel(years[otherIndex])} or later.`,
    }
  }
  return { index, error: null }
}
