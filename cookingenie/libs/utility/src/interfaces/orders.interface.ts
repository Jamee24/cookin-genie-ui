import { CardInfo, CouponInfo, GiftCardInfo, WalletInfo } from "./cart.interface";

export interface IOrderListItem {
  allowedToEdit: boolean;
  allowToModifyTip: boolean;
  tripEndTime?: string;
  tripStarted: boolean;
  createdBy: string;
  latitude?: number;
  longitude?: number;
  status: string;
  orderStatusId: number;
  customerName: string;
  genieName: string;
  customerAddress: string;
  orderDate: string;
  amount: number;
  orderId: string;
  genieImagePath?: null;
  genieId: string;
  orderNo: string;
  fromTime: string;
  toTime: string;
  chatSessionId?: string;
  chatInitiated: boolean;
  isHostCustomer: boolean;
  dishItemCount: number;
  comboCount: number;
  mealPrepItemCount: number;
  giftItemCount: number;
  serviceFee:number;
  serviceStyleId: string;
  serviceStylePortion: number;
  portionSize: number;
  customerAddressId: string;
  tipForGenie: TipForGenie;
  tipId: string;
  tipPercentage: number;
  isCancelAllowed: boolean;
  unreadChatCount: number;
}

export interface TipForGenie {
  orderTipId: string;
  price: number;
  orderId: string;
  status?: number;
  stripeCustomerId: string;
  creditCardId: string;
  percentage: number;
}

export interface TipFormData {
  amount: number;
  tipId: string;
  tipPercentage: number;
  tipAmount: number
}

export interface CreateOrderPayload {
  isHubSpotUser: boolean;
  tipAmount: number;
  tipPercentage: number;
  cardInfo?: CardInfo | null;
  giftInfo?: GiftCardInfo | null;
  couponInfo?: CouponInfo | null;
  cGWalletInfo?: WalletInfo | null;
  cartId: string;
  remainingAmount: number;
  amount: number;
  orderDate?: string;
  trackDeskModel?: TrackDeskPayload | null;
}

export interface TrackDeskPayload {
  linkId: string,
  sourceId : string,
  clickid  : string
}

export interface ReOrderPayload {
  existingCartId: string;
  orderId: string;
  overrideCart?: boolean;
  swapGenie?: boolean;
}
