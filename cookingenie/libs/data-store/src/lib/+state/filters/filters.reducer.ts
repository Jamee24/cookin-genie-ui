import { EntityAdapter, createEntityAdapter } from '@ngrx/entity';
import { createReducer, on, Action } from '@ngrx/store';

import * as FiltersActions from './filters.actions';
import { EMPTY_GUID, FilterCaller, FilterCategory, FiltersState, deepClone, OrderStatusType, OrderType } from '@cookingenie/utility';

export const FILTERS_FEATURE_KEY = 'filters';

export interface FiltersPartialState {
  readonly [FILTERS_FEATURE_KEY]: FiltersState;
}

export const filtersAdapter: EntityAdapter<FiltersState> =
  createEntityAdapter<FiltersState>();

export const initialFiltersState: FiltersState = {
  // set initial required properties
  selectedFilters: {
    categoryId: [],
    cuisineId: [],
    genieId: [],
    tagId: [],
    serviceId: [],
    fromPage: FilterCaller.EXPLORE_CHEF,
    selectedDate: null,
    portion: null,
    zipCodes: [],
    zipCode: '',
    userId: EMPTY_GUID,
  },
  filters: [],
  loaded: false,
  error: null,
};

const reducer = createReducer(
  initialFiltersState,
  on(FiltersActions.setSelectedFilters, (state, { selectedFilters }) => ({
    ...state,
    selectedFilters,
    error: null,
  })),
  on(FiltersActions.setFilterWithSearch, (state, { zipCode, selectedDate }) => ({
    ...state,
    selectedFilters: {
      ...state.selectedFilters,
      zipCodes: zipCode,
      selectedDate
    },
  })),
  on(FiltersActions.updateFiltersByCategory, (state, { categoryId, optionId, isSelected }) => {
    const filters = deepClone(state.filters) as FilterCategory[];
    const selectedFilters = deepClone(state.selectedFilters);
    const category = filters.find(ca => ca.id === categoryId);
    const option = category?.options?.find(op => op.id === optionId);
    if (category && option) {
      option.isSelected = isSelected;
      const selectedList = selectedFilters[category.id] as string[];

      if (isSelected) {
        selectedList.push(optionId);
      } else {
        const idx = selectedList.findIndex(item => item === optionId);
        selectedList.splice(idx, 1);
      }
    }

    return {
    ...state,
    filters,
    selectedFilters,
    loaded: true,
    error: null,
    }
  }),
  on(FiltersActions.clearFiltersByCategory, (state, { categoryId }) => {
    const filters = deepClone(state.filters) as FilterCategory[];
    const selectedFilters = deepClone(state.selectedFilters);
    const category = filters.find(ca => ca.id === categoryId);
    if (category) {
      category.options?.forEach(op => op.isSelected = false);
      selectedFilters[category.id] = [];
    }

    return {
      ...state,
      filters,
      selectedFilters,
      loaded: true,
      error: null,
    };
  }),
  on(FiltersActions.showFilterByCategory, (state, { categoryId }) => {
    const filters = deepClone(state.filters) as FilterCategory[];
    const category = filters.find(ca => ca.id === categoryId);
    if (category) {
      category.show = !category.show;
    }

    return {
      ...state,
      filters,
      loaded: true,
      error: null,
    };
  }),
  on(FiltersActions.updateUserIdInFilters, (state, { userId }) => ({
    ...state,
    selectedFilters: {
      ...state.selectedFilters,
      userId
    }
  })),
  on(FiltersActions.loadFiltersSuccess, (state, { filters }) => ({
    ...state,
    filters,
    loaded: true,
    error: null,
  })),
  on(FiltersActions.loadFiltersFailure, (state, { error }) => ({
    ...state,
    error,
  })),
  on(FiltersActions.setFiltersLoading, (state) => ({
    ...state,
    loaded: false,
  })),
);

export function filtersReducer(
  state: FiltersState | undefined,
  action: Action
) {
  return reducer(state, action);
}
