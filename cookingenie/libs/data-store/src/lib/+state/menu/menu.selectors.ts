import { createFeatureSelector, createSelector } from '@ngrx/store';
import { MENU_FEATURE_KEY, MenuState, menuAdapter } from './menu.reducer';

// Lookup the 'Menu' feature state managed by NgRx
export const selectMenuState =
  createFeatureSelector<MenuState>(MENU_FEATURE_KEY);

const { selectAll, selectEntities } = menuAdapter.getSelectors();

export const selectMenuLoaded = createSelector(
  selectMenuState,
  (state: MenuState) => state.loaded
);

export const selectMenuError = createSelector(
  selectMenuState,
  (state: MenuState) => state.error
);

export const selectAllMenu = createSelector(
  selectMenuState,
  (state: MenuState) => selectAll(state)
);

export const selectMenuEntities = createSelector(
  selectMenuState,
  (state: MenuState) => selectEntities(state)
);

export const selectMenuSelectedId = createSelector(
  selectMenuState,
  (state: MenuState) => state.selectedId
);

export const selectMenuItem = createSelector(
  selectMenuEntities,
  selectMenuSelectedId,
  (entities, selectedId) => (selectedId ? entities[selectedId] : undefined)
);

export const selectMenuRecords = createSelector(
  selectMenuState,
  (state: MenuState) => state.totalRecords
);

export const selectMenuNextAvailability = createSelector(
  selectMenuState,
  (state: MenuState) => state.nextAvailability
);
