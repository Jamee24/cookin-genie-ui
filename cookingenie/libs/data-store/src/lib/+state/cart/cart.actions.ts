import { createAction, props } from '@ngrx/store';
import { BookSlotPayload, Cart, CartDishItem, CartItemPayload, CartSlot, CartUpdateStreamData, DeviceInfo } from '@cookingenie/utility';

export const getCart = createAction(
  '[Cart/API] Get Cart',
  props<{ cartId?: string }>()
);

export const loadCartSuccess = createAction(
  '[Cart/API] Load Cart Success',
  props<{ cart: Cart | null, zipCode: string, address: string, slot: CartSlot }>()
);

export const loadCartFailure = createAction(
  '[Cart/API] Load Cart Failure',
  props<{ error: any }>()
);

export const setDeviceInfo = createAction(
  '[Cart/API] Set Device Info',
  props<{ deviceInfo: DeviceInfo }>()
);

export const showFloatingCart = createAction(
  '[Cart] Show/Hide Floating Cart',
  props<{ isShow: boolean }>()
);

export const addToCart = createAction(
  '[Cart/API] Add To Cart',
  props<{ payload: CartItemPayload, fromChefDetail?: boolean }>()
);

export const swapGenie = createAction(
  '[Cart/API] Swap Genie',
  props<{ payload: CartItemPayload, fromChefDetail?: boolean, redirectionUrl?: string }>()
);

export const deleteCartItem = createAction(
  '[Cart/API] Delete Item',
  props<{ itemId: string, cartItemType?: number, data?: CartUpdateStreamData}>()
);

// Not used
export const deleteCartItemOnClient = createAction(
  '[Cart] Delete Item on Client',
  props<{ itemId: string }>()
);

export const updateCartItem = createAction(
  '[Cart/API] Update Item Portion',
  props<{ itemId: string, portion: number, price: number, itemType: number }>()
);

export const updateCartItemInstruction = createAction(
  '[Cart/API] Update Item Instruction',
  props<{ cartItemId: string, menuItemId: string, instructionNote: string, isCombo?: boolean }>()
);

export const bookCartSlot = createAction(
  '[Cart/API] Book Cart Slot',
  props<{ payload: BookSlotPayload, isCheckout?: boolean }>()
);

// Not used
export const updateCartItemOnClient = createAction(
  '[Cart] Update Item on Client',
  props<{ itemId: string, portion: number, price: number }>()
);

export const updateCartZipCode = createAction(
  '[Cart] Update Cart Zipcode',
  props<{ zipCode: string, address: string }>()
);

export const updateCartSlot = createAction(
  '[Cart] Update Cart Slot',
  props<{ date: string, time?: string }>()
);

export const noopAction = createAction('[Cart] Do nothing');
