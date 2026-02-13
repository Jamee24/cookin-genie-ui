/* eslint-disable @typescript-eslint/no-explicit-any */
import { createAction, props } from '@ngrx/store';

const TYPE = '[Auth]';
export const LOGOUT = `${TYPE} LogOut`;

export const initAuth = createAction(`${TYPE} Init`, props<{params: string}>());

export const loadAuthSuccess = createAction(
  `${TYPE} Load Auth Success`,
  props<{ auth: any }>()
);

export const loadAuthFailure = createAction(
  `${TYPE} Load Auth Failure`,
  props<{ error: any }>()
);

export const SignUp = createAction(`${TYPE} SignUp`, props<{params: any}>());

export const LogOut = createAction(`${TYPE} LogOut`);

export const SetCheckoutLogin = createAction(`${TYPE} Checkout Login User`, props<{params: string | null}>());

// export const SetLoginParams  = createAction(`${TYPE} Login Params`, props<{params: any}>());
