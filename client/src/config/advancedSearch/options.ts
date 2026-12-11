import {
  QueryOption,
  ITerms,
  IOptions,
} from '../../types/config/IAdvancedSearchConfig'
import config from '../config'

/**
 * Checks if configuration is defined
 * @param {ITerms} terms the object containing advanced search terms or undefined
 * @param {IOptions} options the object containing advanced search field options or undefined
 * @returns {boolean}
 */

export const isConfigurationEmpty = (
  terms: ITerms,
  options: IOptions,
): boolean =>
  Object.keys(terms).length === 0 || Object.keys(options).length === 0

/**
 * Looks up the config for a search term.
 * @param {string} scope; the search scope, such as "item"
 * @param {string} term; the search term within that scope, such as "name"
 * @returns {ITerms[string][string] | undefined} the term's config, or undefined if the scope or term is not in the config
 */
const getSearchTermConfig = (
  scope: string,
  term: string,
): ITerms[string][string] | undefined => {
  const { terms } = config.advancedSearch
  // Object.hasOwn so a scope or term such as "constructor" does not match Object's built-in properties
  if (!Object.hasOwn(terms, scope) || !Object.hasOwn(terms[scope], term)) {
    return undefined
  }
  return terms[scope][term]
}

/**
 * Gets the default search options for the user selected advanced search field.
 * @param scope string; current search scope
 * @param term string; selected search term
 * @returns QueryOption[]; list of options, or an empty array if the scope or term is not in the config
 */
export function getDefaultSearchOptions(
  scope: string,
  term: string,
): QueryOption[] {
  const { terms, options } = config.advancedSearch
  // this conditional should only happen when there is no advanced search config
  if (isConfigurationEmpty(terms, options)) {
    return []
  }

  const optionsName = getSearchTermConfig(scope, term)?.defaultOptionsName
  return optionsName !== undefined ? options[optionsName].default : []
}

/**
 * Determines what options to display with the selected advanced search field.
 * @param scope string; current search scope
 * @param term string; selected search term
 * @returns QueryOption[]; list of options, or an empty array if the scope or term is not in the config
 */
export function getAllowedSearchOptions(
  scope: string,
  term: string,
): QueryOption[] {
  const { terms, options } = config.advancedSearch

  // this conditional should only happen when there is no advanced search config
  if (isConfigurationEmpty(terms, options)) {
    return []
  }

  const optionsName = getSearchTermConfig(scope, term)?.allowedOptionsName
  return optionsName !== undefined ? options[optionsName].allowed : []
}

/**
 * Removes or adds values from the current JSON search value based on options the user has selected.
 * @returns object containing the values to add or remove
 */
export const addRemoveConfig: {
  [key in QueryOption]: {
    optionsToAdd: QueryOption[]
    optionsToRemove: QueryOption[]
  }
} = {
  'case-sensitive': {
    optionsToAdd: ['case-sensitive'],
    optionsToRemove: ['case-insensitive'],
  },
  'case-insensitive': {
    optionsToAdd: ['case-insensitive'],
    optionsToRemove: ['case-sensitive', 'exact'],
  },
  'diacritic-sensitive': {
    optionsToAdd: ['diacritic-sensitive'],
    optionsToRemove: ['diacritic-insensitive'],
  },
  'diacritic-insensitive': {
    optionsToAdd: ['diacritic-insensitive'],
    optionsToRemove: ['diacritic-sensitive', 'exact'],
  },
  'punctuation-sensitive': {
    optionsToAdd: ['punctuation-sensitive'],
    optionsToRemove: ['punctuation-insensitive'],
  },
  'punctuation-insensitive': {
    optionsToAdd: ['punctuation-insensitive'],
    optionsToRemove: ['punctuation-sensitive', 'exact'],
  },
  'whitespace-sensitive': {
    optionsToAdd: ['whitespace-sensitive'],
    optionsToRemove: ['whitespace-insensitive'],
  },
  'whitespace-insensitive': {
    optionsToAdd: ['whitespace-insensitive'],
    optionsToRemove: ['whitespace-sensitive', 'exact'],
  },
  unstemmed: {
    optionsToAdd: ['unstemmed'],
    optionsToRemove: ['stemmed'],
  },
  stemmed: {
    optionsToAdd: ['stemmed'],
    optionsToRemove: ['unstemmed', 'exact'],
  },
  unwildcarded: {
    optionsToAdd: ['unwildcarded'],
    optionsToRemove: ['wildcarded'],
  },
  wildcarded: {
    optionsToAdd: ['wildcarded'],
    optionsToRemove: ['unwildcarded', 'exact'],
  },
  exact: {
    optionsToAdd: [
      'case-sensitive',
      'diacritic-sensitive',
      'punctuation-sensitive',
      'whitespace-sensitive',
      'unstemmed',
      'unwildcarded',
    ],
    optionsToRemove: [
      'case-insensitive',
      'diacritic-insensitive',
      'punctuation-insensitive',
      'whitespace-insensitive',
      'stemmed',
      'wildcarded',
    ],
  },
}
