import { createFeatureSelector, createSelector } from '@ngrx/store';
import { CHEFS_FEATURE_KEY, ChefsState, chefsAdapter } from './chefs.reducer';

// Lookup the 'Chefs' feature state managed by NgRx
export const selectChefsState =
  createFeatureSelector<ChefsState>(CHEFS_FEATURE_KEY);

const { selectAll, selectEntities } = chefsAdapter.getSelectors();

export const selectChefsLoaded = createSelector(
  selectChefsState,
  (state: ChefsState) => state.loaded
);

export const selectChefsError = createSelector(
  selectChefsState,
  (state: ChefsState) => state.error
);

export const selectAllChefs = createSelector(
  selectChefsState,
  (state: ChefsState) => selectAll(state)
);

export const selectChefsEntities = createSelector(
  selectChefsState,
  (state: ChefsState) => selectEntities(state)
);

export const selectChefById = (id: string) => createSelector(
  selectChefsEntities,
  (entities) => (id ? entities[id] : undefined)
);

export const selectChefRecords = createSelector(
  selectChefsState,
  (state: ChefsState) => state.totalRecords
);

export const selectChefNextAvailability = createSelector(
  selectChefsState,
  (state: ChefsState) => state.nextAvailability
);

export const selectFavouriteChefsLoaded = createSelector(
  selectChefsState,
  (state: ChefsState) => state.loaded
);

export const selectFavouriteChefsError = createSelector(
  selectChefsState,
  (state: ChefsState) => state.error
);
