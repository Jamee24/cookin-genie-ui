import { ChefAvailability, Menu, SelectedFilters } from '@cookingenie/utility';
import { createAction, props } from '@ngrx/store';

export const initMenu = createAction(
  '[Menu] Init',
  props<{ filters: SelectedFilters, cartId?: string }>()
);

export const cancelMenu = createAction('[Menu] Cancel');

export const loadMenuSuccess = createAction(
  '[Menu/API] Load Menu Success',
  props<
  { 
    menu: Menu[] 
    nextAvailability: ChefAvailability[],
    totalRecords: number
  }>()
);

export const loadMenuFailure = createAction(
  '[Menu/API] Load Menu Failure',
  props<{ error: any }>()
);
