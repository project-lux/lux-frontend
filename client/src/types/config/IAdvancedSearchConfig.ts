export type QueryOption =
  | 'case-sensitive'
  | 'case-insensitive'
  | 'diacritic-sensitive'
  | 'diacritic-insensitive'
  | 'punctuation-sensitive'
  | 'punctuation-insensitive'
  | 'whitespace-sensitive'
  | 'whitespace-insensitive'
  | 'unstemmed'
  | 'stemmed'
  | 'unwildcarded'
  | 'wildcarded'
  | 'exact'

export interface IOptions {
  keyword: {
    allowed: Array<QueryOption>
    default: Array<QueryOption>
  }
  exact: {
    allowed: Array<QueryOption>
    default: Array<QueryOption>
  }
}

export interface ITerms {
  [key: string]: {
    [key: string]: {
      label: string
      aiInterpretationLabel: string
      helpText: string
      relation: string
      // the name of an options group, used as a key into IOptions
      allowedOptionsName?: keyof IOptions
      defaultOptionsName?: keyof IOptions
      autoCompleteContext?: string
    }
  }
}

export interface IAdvancedSearchConfig {
  terms: ITerms
  options: IOptions
  stopWords: Array<string>
}
