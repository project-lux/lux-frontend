import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

import { AI_ASSISTED_SEARCH_STORAGE_KEY } from '../../config/aiAssistedSearch/variables'

export interface ICurrentSearchState {
  searchType: 'advanced' | 'simple'
  isAiSearch: boolean
  clearedAdvancedSearch: boolean
  autoFocusNextInput: boolean
  focusResultsHeader: boolean
}

// Read the user's saved AI-assisted search preference when the store is created, so the first render
// already has the correct value instead of correcting it in an effect.
const getStoredIsAiSearch = (): boolean => {
  try {
    const storedIsActive = localStorage.getItem(AI_ASSISTED_SEARCH_STORAGE_KEY)
    return storedIsActive === null ? true : JSON.parse(storedIsActive) === true
  } catch {
    // Defaults to true when nothing is saved
    return true
  }
}

const initialState: ICurrentSearchState = {
  searchType: 'simple',
  isAiSearch: getStoredIsAiSearch(),
  clearedAdvancedSearch: false,
  // set when the user selects an advanced search field so only the newly added input receives focus
  autoFocusNextInput: false,
  // set when an advanced search is submitted so focus moves to the results heading once results load
  focusResultsHeader: false,
}

export const currentSearchSlice = createSlice({
  name: 'currentSearch',
  initialState,
  reducers: {
    // Updates the state.value onChange of user input
    changeClearedAdvancedSearch: (
      state,
      action: PayloadAction<{ value: boolean }>,
    ) => {
      const { value } = action.payload
      state.clearedAdvancedSearch = value
    },
    // Updates the state.value onChange of user input
    changeCurrentSearchState: (
      state,
      action: PayloadAction<{ value: 'advanced' | 'simple' }>,
    ) => {
      const { value } = action.payload
      state.searchType = value
    },
    changeIsAiSearch: (state, action: PayloadAction<{ value: boolean }>) => {
      const { value } = action.payload
      state.isAiSearch = value
    },
    changeAutoFocusNextInput: (
      state,
      action: PayloadAction<{ value: boolean }>,
    ) => {
      const { value } = action.payload
      state.autoFocusNextInput = value
    },
    changeFocusResultsHeader: (
      state,
      action: PayloadAction<{ value: boolean }>,
    ) => {
      const { value } = action.payload
      state.focusResultsHeader = value
    },
    resetState: () => initialState,
  },
})

export const {
  changeClearedAdvancedSearch,
  changeCurrentSearchState,
  changeIsAiSearch,
  changeAutoFocusNextInput,
  changeFocusResultsHeader,
  resetState,
} = currentSearchSlice.actions

export default currentSearchSlice.reducer
