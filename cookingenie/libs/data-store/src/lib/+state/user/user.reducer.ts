import { createReducer, on, Action } from '@ngrx/store';

import * as UserActions from './user.actions';
import { UserState } from './user.models';
import { Statuses, deepClone } from '@cookingenie/utility';

export const USER_FEATURE_KEY = 'user';

export const initialUserState: UserState = {
  data: null,
  status: Statuses.UNINITIALIZED
};

const reducer = createReducer(
  initialUserState,
  on(UserActions.SetUser, (state, payload) => {
    return {
      ...state,
      data: payload.user,
      status: Statuses.LOADED
    };
  }),
  on(UserActions.SetProfilePicture, (state, { url }) => {
    const newState = deepClone(state);
    if (newState && newState.data) {
      newState.data.filePath = url;
    }
    return {
      ...newState
    };
  }),
  on(UserActions.LoadingUser, (state) => {
    return {
      ...state,
      data: null,
      status: Statuses.LOADING
    }
  }),
  on(UserActions.ResetUser, (state => ({ ...state, data: null, status: Statuses.UNINITIALIZED })))
);

export function userReducer(state: UserState | undefined, action: Action) {
  return reducer(state, action);
}
