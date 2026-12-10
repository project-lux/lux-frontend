import { getDataApiBaseUrl } from '../../config/config'
import { useGetItemQuery } from '../../redux/api/ml_api'
import { apiText, stripYaleIdPrefix } from '../parse/data/helper'

interface IApiTextInput {
  textOrUri: string | null | undefined // the text or uri to be transformed to text
  pageUri: string // the uri of the current page
  filterByAatValue?: string // optional; the AAT to filter by
}

interface IApiTextOutput {
  value: string | null
  isReady: boolean
}

export default function useApiText(input: IApiTextInput): IApiTextOutput {
  const result: IApiTextOutput = {
    value: null,
    isReady: false,
  }

  // treat undefined like null so the rest of the hook only checks for null
  const textOrUri = input.textOrUri ?? null

  const containsBaseUrl =
    textOrUri !== null && textOrUri.includes(getDataApiBaseUrl())
  const uri = textOrUri !== null ? stripYaleIdPrefix(textOrUri) : ''

  const { data, isSuccess, isError } = useGetItemQuery(
    { uri, profile: 'results' },
    {
      skip: !containsBaseUrl,
    },
  )

  if (isSuccess && data) {
    result.value = apiText(data, input.pageUri, input.filterByAatValue)
  }

  if (!containsBaseUrl) {
    result.value = textOrUri
  }

  if (isSuccess || isError || !containsBaseUrl) {
    result.isReady = true
  }

  if (isError) {
    console.error(
      `Error useApiText retrieving data for uri: ${uri} on page: ${input.pageUri}`,
    )
  }

  return result
}
