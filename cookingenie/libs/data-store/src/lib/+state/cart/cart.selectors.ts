import { createFeatureSelector, createSelector } from '@ngrx/store';
import { CART_FEATURE_KEY, CartState, cartAdapter } from './cart.reducer';
import { GenieBasicInfo } from '@cookingenie/utility';

// Lookup the 'Cart' feature state managed by NgRx
export const selectCartState =
  createFeatureSelector<CartState>(CART_FEATURE_KEY);

export const selectCartLoaded = createSelector(
  selectCartState,
  (state: CartState) => state.loaded
);
export const selectCartError = createSelector(
  selectCartState,
  (state: CartState) => state.error
);
export const selectCart = createSelector(
  selectCartState,
  (state: CartState) => state.cart
);
export const selectDeviceInfo = createSelector(
  selectCartState,
  (state: CartState) => state.deviceInfo
);

export const selectCartGenieInfo = createSelector(
  selectCartState,
  (state: CartState) => {
    return {
      genieId: state.cart?.genieId,
      genieName: state.cart?.genieName,
      genieImagePath: state.cart?.imagePath
    } as GenieBasicInfo;
  }
);

export const selectShowFloatingCart = createSelector(
  selectCartState,
  (state: CartState) => state.showFloatingCart
);
