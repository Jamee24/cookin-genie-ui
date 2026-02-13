import { createReducer, on, Action } from '@ngrx/store';

import * as SearchActions from './search.actions';
import { Search, deepClone } from '@cookingenie/utility';

export const SEARCH_FEATURE_KEY = 'search';

export interface SearchState {
  searchInfo: Search,
  isSearched: boolean;
  isResetAll: boolean; // has the Search has been used
}

export interface SearchPartialState {
  readonly [SEARCH_FEATURE_KEY]: SearchState;
}

export const initialSearchState: SearchState = {
  // set initial required properties
  searchInfo: {
    date: {
      startDate: '',
      endDate: '',
      preferredDate: '',
      deviation: 0,
    },
    location: {
      formattedAddress: '',
      zipCode: '',
      latitude: null,
      longitude: null
    },
    portion: 2,
  },
  isSearched: false,
  isResetAll: false,
};

const reducer = createReducer(
  initialSearchState,
  on(SearchActions.initSearch, (state) => ({
    ...state,
    isSearched: false,
  })),
  on(SearchActions.setSearchInfo, (state, { searchInfo }) => ({
    ...state,
    searchInfo,
    isSearched: true,
  })),
  on(SearchActions.setSearchDateAndTime, (state, { date, time }) => {
    const searchInfo: Search = deepClone(state.searchInfo);
    searchInfo.time = time;
    if (searchInfo.date) {
      const d = date.includes('T') ? date.split('T') : '';
      searchInfo.date.preferredDate = d ? d[0] : date;
      // searchInfo.date.preferredDate = date;
    }

    return {
      ...state,
      searchInfo,
      isSearched: true,
    }
  }),
  on(SearchActions.setSearchZipCode, (state, { zipCode, address }) => {
    const searchInfo: Search = deepClone(state.searchInfo);
    if (searchInfo.location) {
      searchInfo.location.zipCode = zipCode;
      searchInfo.location.formattedAddress = address;
    }

    return {
      ...state,
      searchInfo,
      isSearched: true,
    }
  }),
  on(SearchActions.clearTimeFromSearch, (state) => ({
    ...state,
    searchInfo: {
      ...state.searchInfo,
      time: ''
    }
  })),
  on(SearchActions.setClearSearch, (state) => {
    return {
      ...state,
      isResetAll: true
    }
  })
);

export function searchReducer(state: SearchState | undefined, action: Action) {
  return reducer(state, action);
}
