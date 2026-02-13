/* eslint-disable @typescript-eslint/no-explicit-any */
import { createAction, props } from '@ngrx/store';
import { UserEntity } from './user.models';

const TYPE = '[User]';

export const GetIdentity = createAction(`${TYPE} Identity API`, props<{ params: any }>())
export const GetProfile = createAction(`${TYPE} Get Profile`, props<{ params: any }>());
export const SetUser = createAction(`${TYPE} Set User`, props<{ user: any }>());
export const SetProfilePicture = createAction(`${TYPE} Set Profile Picture`, props<{ url: string }>());
export const LoadingUser = createAction(`${TYPE} Loading User`);
export const ResetUser = createAction(`${TYPE} Reset User`);

// export const initUser = createAction(`${TYPE} Get Profile`);

export const loadUserSuccess = createAction('[User/API] Load User Success', props<{ user: any }>());

export const loadUserFailure = createAction(
  '[User/API] Load User Failure',
  props<{ error: any }>()
);
