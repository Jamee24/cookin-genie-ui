import { OrderFilterState } from "@cookingenie/utility";
import { createFeatureSelector, createSelector } from "@ngrx/store";
import { ORDER_FILTERS_FEATURE_KEY } from "./order-filter.reducer";

export const selectOrderFiltersState = 
  createFeatureSelector<OrderFilterState>(ORDER_FILTERS_FEATURE_KEY)

export const selectSelectedOrderFilters = createSelector(
  selectOrderFiltersState,
  (state: OrderFilterState) => state
)