import { createFeatureSelector, createSelector } from '@ngrx/store';
import {
  FILTERS_FEATURE_KEY,
} from './filters.reducer';
import { FiltersState } from '@cookingenie/utility';

// Lookup the 'Filters' feature state managed by NgRx
export const selectFiltersState =
  createFeatureSelector<FiltersState>(FILTERS_FEATURE_KEY);

export const selectSelectedFilters = createSelector(
  selectFiltersState,
  (state: FiltersState) => state.selectedFilters
);

export const selectFilterState = createSelector(
  selectFiltersState,
  (state: FiltersState) => state
);


export const selectFiltersLoaded = createSelector(
  selectFiltersState,
  (state: FiltersState) => state.loaded
);

export const selectFiltersError = createSelector(
  selectFiltersState,
  (state: FiltersState) => state.error
);
