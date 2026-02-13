import { createFeatureSelector, createSelector } from '@ngrx/store';
import {
  SPECIALS_FEATURE_KEY,
  SpecialsState,
  specialsAdapter,
} from './specials.reducer';

// Lookup the 'Specials' feature state managed by NgRx
export const selectSpecialsState =
  createFeatureSelector<SpecialsState>(SPECIALS_FEATURE_KEY);

const { selectAll, selectEntities } = specialsAdapter.getSelectors();

export const selectSpecialsLoaded = createSelector(
  selectSpecialsState,
  (state: SpecialsState) => state.loaded
);

export const selectSpecialsError = createSelector(
  selectSpecialsState,
  (state: SpecialsState) => state.error
);

export const selectAllSpecials = createSelector(
  selectSpecialsState,
  (state: SpecialsState) => selectAll(state)
);

export const selectSpecialsEntities = createSelector(
  selectSpecialsState,
  (state: SpecialsState) => selectEntities(state)
);

export const selectSelectedId = createSelector(
  selectSpecialsState,
  (state: SpecialsState) => state.selectedId
);

export const selectEntity = createSelector(
  selectSpecialsEntities,
  selectSelectedId,
  (entities, selectedId) => (selectedId ? entities[selectedId] : undefined)
);

