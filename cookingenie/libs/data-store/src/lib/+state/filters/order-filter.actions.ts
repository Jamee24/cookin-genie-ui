import { createAction, props } from '@ngrx/store';
import { IOrderDate, IOrderStatus, IOrderType } from '@cookingenie/utility';

export const setOrderStatusFilter = createAction(
  '[Filters] Set Filter With Order Status',
  props<{ orderStatus: IOrderStatus[] }>()
);
  
export const setOrderTypeFilter = createAction(
  '[Filters] Set Filter With Order Type',
  props<{ orderType: IOrderType[] }>()
);

export const setOrderByDateFilter = createAction(
  '[Filters] Set Filter With Order Date',
  props<{ orderDate: IOrderDate[] }>()
);