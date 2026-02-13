import { EntityState, EntityAdapter, createEntityAdapter } from '@ngrx/entity';
import { createReducer, on, Action } from '@ngrx/store';

import * as SpecialsActions from './specials.actions';
import { ChefSpecial } from '@cookingenie/utility';

export const SPECIALS_FEATURE_KEY = 'specials';

export interface SpecialsState extends EntityState<ChefSpecial> {
  selectedId?: string | number; // which Specials record has been selected
  loaded: boolean; // has the Specials list been loaded
  error?: string | null; // last known error (if any)
  protion?: number;
  price?: number;
}

export interface SpecialsPartialState {
  readonly [SPECIALS_FEATURE_KEY]: SpecialsState;
}

export const specialsAdapter: EntityAdapter<ChefSpecial> =
  createEntityAdapter<ChefSpecial>({
    selectId: cs => cs.comboId
  });

export const initialSpecialsState: SpecialsState =
  specialsAdapter.getInitialState({
    // set initial required properties
    loaded: false,
  });

const reducer = createReducer(
  initialSpecialsState,
  on(SpecialsActions.initSpecials, (state) => ({
    ...state,
    loaded: false,
    error: null,
  })),
  on(SpecialsActions.loadSpecialsSuccess, (state, { specials }) =>
    specialsAdapter.setAll(specials, { ...state, loaded: true })
  ),
  on(SpecialsActions.loadSpecialsFailure, (state, { error }) => ({
    ...state,
    error,
  }))
);

export function specialsReducer(
  state: SpecialsState | undefined,
  action: Action
) {
  return reducer(state, action);
}
