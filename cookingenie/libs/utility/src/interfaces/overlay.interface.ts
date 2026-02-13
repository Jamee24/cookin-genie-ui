import { AddToCartItem, Cart } from "./cart.interface";
import { IOrderListItem } from "./orders.interface";

export enum OverlayType {
    SEARCH_INFO,
    TAKE_CART_SLOT,
    SWAP_GENIE,
    TAKE_REORDER_SLOT,
    VALIDATE_LOCATION,
  }

  export interface OverlayEvent {
    type: OverlayType;
    data: OverlayInfo;
    redirectTo?: string;
  }

  export interface OverlayInfo {
    zipCode?: string;
    address?: string;
    selectedDate?: string;
    selectedTime?: string;
    fromChefDetail?: boolean;
    item: AddToCartItem;
    cart?: Cart | null;
    isSwapGenie?: boolean;
    orderData?: IOrderListItem | null;
    genieId?: string;
    isCustomizeChefSpecial?: boolean;
  }
