import { createFeatureSelector, createSelector } from '@ngrx/store';
import {
  SEARCH_FEATURE_KEY,
  SearchState,
} from './search.reducer';

// Lookup the 'Search' feature state managed by NgRx
export const selectSearchState =
  createFeatureSelector<SearchState>(SEARCH_FEATURE_KEY);

export const selectIsSearched = createSelector(
  selectSearchState,
  (state: SearchState) => state.isSearched
);

export const selectSearchInfo = createSelector(
  selectSearchState,
  (state: SearchState) => state.searchInfo
);

export const selectClearSearch = createSelector(
  selectSearchState,
  (state: SearchState) => state.isResetAll
);
