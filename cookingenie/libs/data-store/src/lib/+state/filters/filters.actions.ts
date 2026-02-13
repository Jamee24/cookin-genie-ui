import { createAction, props } from '@ngrx/store';
import { FilterCategory, IOrderDate, IOrderStatus, IOrderType, SearchDate, SelectedFilters } from '@cookingenie/utility';

export const initFilters = createAction(
  '[Filters/API] Init',
  props<{ selectedFilters?: SelectedFilters}>()
);

export const setFiltersLoading = createAction(
  '[Filters] Looading'
);

export const loadFiltersSuccess = createAction(
  '[Filters/API] Load Filters Success',
  props<{ filters: FilterCategory[] }>()
);

export const loadFiltersFailure = createAction(
  '[Filters/API] Load Filters Failure',
  props<{ error: any }>()
);

export const setSelectedFilters = createAction(
  '[Filters] Set Selected Filters',
  props<{ selectedFilters: SelectedFilters }>()
);

export const updateUserIdInFilters = createAction(
  '[Filters] Update UserId in Filters',
  props<{ userId: string }>()
);

export const setFilterWithSearch = createAction(
  '[Filters] Set Filter with Search Info',
  props<{ zipCode: string[], selectedDate: SearchDate | null }>()
);

export const updateFiltersByCategory = createAction(
  '[Filters] Update Filter Category',
  props<{ categoryId: string, optionId: string, isSelected: boolean }>()
);

export const showFilterByCategory = createAction(
  '[Filters] Show/Hide Filter Category',
  props<{ categoryId: string }>()
);

export const clearFiltersByCategory = createAction(
  '[Filters] Clear Filter Category',
  props<{ categoryId: string }>()
);
