import { createFeatureSelector, createSelector } from '@ngrx/store';
// import { USER_FEATURE_KEY, UserState, userAdapter } from './user.reducer';
import { USER_FEATURE_KEY} from './user.reducer';
import { Statuses } from '@cookingenie/utility';
import { UserState } from './user.models';

// Lookup the 'User' feature state managed by NgRx
export const selectUserState =
  createFeatureSelector<UserState>(USER_FEATURE_KEY);

// const { selectAll, selectEntities } = userAdapter.getSelectors();

export const isUserLoading = createSelector(
  selectUserState,
  (state: UserState) => state.status === Statuses.LOADING
);

export const selectUserData = createSelector(
  selectUserState,
  (state: UserState) => state.data
);

export const selectUserId = createSelector(
  selectUserState,
  (state: UserState) => state.data?.userId || ''
);

export const selectIsUserLoggedIn = createSelector(
  selectUserState,
  (state: UserState) => !!state.data
);

// export const selectUserLoaded = createSelector(
//   selectUserState,
//   (state: UserState) => state.loaded
// );

// export const selectUserError = createSelector(
//   selectUserState,
//   (state: UserState) => state.error
// );

// export const selectAllUser = createSelector(
//   selectUserState,
//   (state: UserState) => selectAll(state)
// );

// export const selectUserEntities = createSelector(
//   selectUserState,
//   (state: UserState) => selectEntities(state)
// );

// export const selectSelectedId = createSelector(
//   selectUserState,
//   (state: UserState) => state.selectedId
// );

// export const selectEntity = createSelector(
//   selectUserEntities,
//   selectSelectedId,
//   (entities, selectedId) => (selectedId ? entities[selectedId] : undefined)
// );
