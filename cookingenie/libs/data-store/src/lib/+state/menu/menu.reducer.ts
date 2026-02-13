import { EntityState, EntityAdapter, createEntityAdapter } from '@ngrx/entity';
import { createReducer, on, Action } from '@ngrx/store';

import * as MenuActions from './menu.actions';
import { ChefAvailability, Menu } from '@cookingenie/utility';


export const MENU_FEATURE_KEY = 'menu';

export interface MenuState extends EntityState<Menu> {
  nextAvailability: ChefAvailability[],
  totalRecords: number;
  selectedId?: string | number; // which Menu record has been selected
  loaded: boolean; // has the Menu list been loaded
  error?: string | null; // last known error (if any)
}

export interface MenuPartialState {
  readonly [MENU_FEATURE_KEY]: MenuState;
}

export const menuAdapter: EntityAdapter<Menu> = createEntityAdapter<Menu>();

export const initialMenuState: MenuState = menuAdapter.getInitialState({
  // set initial required properties
  totalRecords: 0,
  nextAvailability: [],
  loaded: false,
});

const reducer = createReducer(
  initialMenuState,
  on(MenuActions.initMenu, (state) => ({
    ...state,
    loaded: false,
    error: null,
  })),
  on(MenuActions.loadMenuSuccess, (state, { menu, nextAvailability, totalRecords }) =>
    menuAdapter.setAll(menu, {
      ...state,
      nextAvailability,
      totalRecords,
      loaded: true,
    })
  ),
  on(MenuActions.loadMenuFailure, (state, { error }) => ({ ...state, error }))
);

export function menuReducer(state: MenuState | undefined, action: Action) {
  return reducer(state, action);
}
