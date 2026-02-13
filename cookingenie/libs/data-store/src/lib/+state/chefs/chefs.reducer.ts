import { EntityState, EntityAdapter, createEntityAdapter } from '@ngrx/entity';
import { createReducer, on, Action } from '@ngrx/store';

import * as ChefsActions from './chefs.actions';
import { Chef, ChefAvailability, PagingModel } from '@cookingenie/utility';

export const CHEFS_FEATURE_KEY = 'chefs';

export interface ChefsState extends EntityState<Chef> {
  selectedId?: string | number; // which Chefs record has been selected
  nextAvailability: ChefAvailability[];
  pagingModel?: PagingModel;
  totalRecords: number;
  loaded: boolean; // has the Chefs list been loaded
  error?: string | null; // last known error (if any)
}

export interface ChefsPartialState {
  readonly [CHEFS_FEATURE_KEY]: ChefsState;
}

export const chefsAdapter: EntityAdapter<Chef> =
  createEntityAdapter<Chef>({
    selectId: et => et.genieId
  });

export const initialChefsState: ChefsState = chefsAdapter.getInitialState({
  // set initial required properties
  nextAvailability: [],
  totalRecords: 0,
  loaded: false,
});

const reducer = createReducer(
  initialChefsState,
  on(ChefsActions.loadChefs, (state) => ({
    ...state,
    loaded: false,
    error: null,
  })),
  on(ChefsActions.loadChefsSuccess, (state, { chefs, pagingModel, nextAvailability, totalRecords }) =>
    chefsAdapter.setAll(chefs,
    {
      ...state,
      pagingModel,
      nextAvailability,
      totalRecords,
      loaded: true
    })
  ),
  on(ChefsActions.loadChefsFailure, (state, { error }) => ({ ...state, error })),
  on(ChefsActions.loadFavouriteChefsSuccess, (state, { chefs, pagingModel, nextAvailability, totalRecords }) =>
    chefsAdapter.setAll(chefs,
    {
      ...state,
      pagingModel,
      nextAvailability,
      totalRecords,
      loaded: true
    })
  ),
  on(ChefsActions.loadFavouriteChefsFailure, (state, { error }) => ({ ...state, error })),
);

export function chefsReducer(state: ChefsState | undefined, action: Action) {
  return reducer(state, action);
}
