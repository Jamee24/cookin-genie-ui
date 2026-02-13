import { createAction, props } from '@ngrx/store';
import { Search, SessionStorageService } from '@cookingenie/utility';

export const initSearch = createAction('[Search Page] Init');

export const initSearchWithSession = createAction(
  '[Search Page] Init with session',
  props<{ storage: SessionStorageService }>()
);

export const setSearchZipCode = createAction(
  '[Search] Set Zip Code',
  props<{ zipCode: string, address: string }>()
);

export const setSearchDateAndTime = createAction(
  '[Search] Set date and time',
  props<{ date: string, time?: string }>()
);

export const setSearchPortion = createAction(
  '[Search] Set portion',
  props<{ portion: number }>()
);

export const setSearchInfo = createAction(
  '[Search] Set Search Info',
  props<{ searchInfo: Search }>()
);

export const applySearch = createAction(
  '[Search] Apply Search',
  props<{ searchInfo: Search, isHomePage: boolean}>()
);

export const clearTimeFromSearch = createAction(
  '[Search] Clear Time from Search'
);

export const clearSearch = createAction(
  '[Search] Clear Search',
  props<{ isHomePage: boolean}>()
)

export const setClearSearch = createAction(
  '[Search] Clear All Search Data'
)
