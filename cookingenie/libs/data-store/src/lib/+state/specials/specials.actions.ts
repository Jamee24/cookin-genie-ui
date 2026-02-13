import { ChefSpecial, CustomizeComboSetPortion, SelectedFilters } from '@cookingenie/utility';
import { createAction, props } from '@ngrx/store';


export const initSpecials = createAction(
  '[Specials/API] Init',
  props<{ filters: SelectedFilters, cartId?: string }>()
);

export const loadSpecialsSuccess = createAction(
  '[Specials/API] Load Specials Success',
  props<{ specials: ChefSpecial[] }>()
);

export const loadSpecialsFailure = createAction(
  '[Specials/API] Load Specials Failure',
  props<{ error: any }>()
);
