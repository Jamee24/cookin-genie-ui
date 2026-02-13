import { createReducer, on, Action } from '@ngrx/store';
import * as FiltersActions from './order-filter.actions';
import { OrderStatusType, OrderType, OrderFilterState } from '@cookingenie/utility';

export const ORDER_FILTERS_FEATURE_KEY = 'order-filters';

export const initialOrderFilterState: OrderFilterState = {
  orderStatus: [
    { label: 'Upcoming', value: OrderStatusType.upcoming, checked: true, disable: false },
    { label: 'Past', value: OrderStatusType.completed, checked: true, disable: false },
    { label: 'Cancelled', value: OrderStatusType.cancelled, checked: true, disable: false },
  ],
  orderType: [
    { label: 'À la carte', value: OrderType.dish, checked: true, disable: false },
    { label: 'Chef Special', value: OrderType.combo, checked: true, disable: false },
    { label: 'Meal Prep', value: OrderType.mealPrep, checked: true, disable: false },
    { label: 'Gift Card', value: OrderType.gift, checked: true, disable: false },
  ],
  orderDate: [
    { label: 'Last 30 days', value: 30, type: 'days', checked: false, disable: false },
    { label: 'Last 3 month', value: 90, type: 'days', checked: false, disable: false },
    { label: 'Last 6 month', value: 180, type: 'days', checked: false, disable: false },
  ]
}

const reducer = createReducer(
  initialOrderFilterState,
  on(FiltersActions.setOrderStatusFilter, (state, { orderStatus }) => ({
    ...state,
    orderStatus: orderStatus
  })),
  on(FiltersActions.setOrderTypeFilter, (state, { orderType }) => ({
    ...state,
    orderType: orderType
  })),
  on(FiltersActions.setOrderByDateFilter, (state, { orderDate }) => ({
    ...state,
    orderDate: orderDate
  }))
);

export function orderfiltersReducer(
  state: OrderFilterState | undefined,
  action: Action
) {
  return reducer(state, action);
}