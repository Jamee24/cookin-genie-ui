import { EntityAdapter, createEntityAdapter } from '@ngrx/entity';
import { createReducer, on, Action } from '@ngrx/store';

import * as CartActions from './cart.actions';
import { CartEntity } from './cart.models';
import { Cart, CartSlot, DeviceInfo, DiscountInfo, deepClone } from '@cookingenie/utility';

export const CART_FEATURE_KEY = 'cart';

export interface CartState {
  cart: Cart | null;
  zipCode: string;
  address: string;
  dateTimeSlot: CartSlot;
  discountInfo: DiscountInfo | null;
  deviceInfo: DeviceInfo;
  showFloatingCart: boolean;
  loaded: boolean; // has the Cart list been loaded
  error?: string | null; // last known error (if any)
}

export interface CartPartialState {
  readonly [CART_FEATURE_KEY]: CartState;
}

export const cartAdapter: EntityAdapter<CartEntity> =
  createEntityAdapter<CartEntity>();

export const initialCartState: CartState = {
  // set initial required properties
  deviceInfo: {
    browser: '',
    device: '',
    ipAddress: '',
  },
  zipCode: '',
  address: '',
  dateTimeSlot: {
    date: '',
    time: ''
  },
  discountInfo: null,
  cart: null,
  showFloatingCart: false,
  loaded: false,
};

const reducer = createReducer(
  initialCartState,
  on(CartActions.loadCartSuccess, (state, { cart, zipCode, address, slot }) => ({
    ...state,
    cart,
    zipCode: zipCode,
    address: address,
    dateTimeSlot: slot,
    loaded: true,
  })),
  on(CartActions.loadCartFailure, (state, { error }) => ({
    ...state,
    error
  })),
  on(CartActions.showFloatingCart, (state, { isShow }) => ({
    ...state,
    showFloatingCart: isShow
  })),
  on(CartActions.updateCartItemOnClient, (state, { itemId, portion, price }) => {
    const newState: CartState = deepClone(state);

    newState.cart?.basketDetails.forEach(item => {
      if (item.id === itemId) {
        item.portionSize = portion;
        item.price = price;
        item.portionPriceJson.forEach(op => {
          op.isCartPortion = op.portion === portion;
        });
      }
    });

    return {
      ...newState,
    }
  }),
  on(CartActions.deleteCartItemOnClient, (state, { itemId }) => {
    const newState: CartState = deepClone(state);

    const idx = newState.cart?.basketDetails.findIndex(item => item.id === itemId);
    if (idx) {
      newState.cart?.basketDetails.splice(idx, 1);
    }

    return {
      ...newState,
    }
  }),
  on(CartActions.updateCartZipCode, (state, { zipCode, address }) => ({
      ...state,
      zipCode,
      address
  })),
  on(CartActions.updateCartSlot, (state, { date, time }) => ({
    ...state,
    dateTimeSlot: {
      date,
      time: time || ''
    }
}))
);

export function cartReducer(state: CartState | undefined, action: Action) {
  return reducer(state, action);
}
