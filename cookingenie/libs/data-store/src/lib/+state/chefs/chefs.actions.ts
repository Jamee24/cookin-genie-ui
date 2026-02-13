import { createAction, props } from '@ngrx/store';
import { Chef, ChefAvailability, PagingModel, SelectedFilters, FavouriteChefFilters } from '@cookingenie/utility';

export const loadChefs = createAction(
  '[Chefs/API] Load Chefs',
  props<{ filters: SelectedFilters }>()
);

export const loadChefsSuccess = createAction(
  '[Chefs/API] Load Chefs Success',
  props<{
    chefs: Chef[],
    pagingModel: PagingModel,
    nextAvailability: ChefAvailability[],
    totalRecords: number
  }>()
);

export const loadChefsFailure = createAction(
  '[Chefs/API] Load Chefs Failure',
  props<{ error: any }>()
);

export const loadFavouriteChefs = createAction(
  '[Chefs/API] Load Favourite Chefs',
  props<{ filters: FavouriteChefFilters }>()
);

export const loadFavouriteChefsSuccess = createAction(
  '[Chefs/API] Load Favourite Chefs Success',
  props<{
    chefs: Chef[],
    pagingModel: PagingModel,
    nextAvailability: ChefAvailability[],
    totalRecords: number
  }>()
);

export const loadFavouriteChefsFailure = createAction(
  '[Chefs/API] Load Favourite Chefs Failure',
  props<{ error: any }>()
);
