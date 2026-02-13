/* eslint-disable @typescript-eslint/no-explicit-any */
export interface OrderModel {
  amount: any;
  tipAmount: any;
  dietaryInstruction: any;
  cartInfo: any;
  customerId: any;
  isPayLater: any;
  serviceTypeId: any;
  serviceStyleAmount: any;
  serviceStylePortion: any;
  cardInfo: any;
  cartcomboInfo: any;
  //systemInfo: any;
  //giftInfo: any;
  //couponInfo: any;
  //cGWalletInfo: any;
  cartHeaderInfo: any;
  isDietaryAccepted: any;
  dietaryRestrictionCollection: any;
  cartMealPrepInfo: any;
}

export interface CalculationModel {
  customerId: string,
  orderTotalAmount: number,
  couponCode: string,
  giftCode: string,
  isWallet: boolean,
  cartItems: CartItemModel[],
  genieId: string,
  genieName: string,
}

interface CartItemModel {
  itemTypeId: number,
  id: string,
  itemName: string,
  amount: number
}

export interface IOrders {
  orderInfo: IOrderInfo
  orderGenieInfo: IOrderGenieInfo;
  orderCustomerInfo: IOrderCustomerInfo;
  orderPaymentInfo: IOrderPaymentInfo;
  tipForGenie: IOrderTipForGenie;
  isOnlyGiftCardOrder: boolean;
}

export interface IOrderInfo {
  orderId: string;
  orderNo: string;
  actualAmount: number;
  allowToModifyTip: boolean;
  chatSessionId: string;
  isDietaryAccepted: boolean;
  orderStatusId: number;
  orderDate: string;
  scheduleDate: string;
  selectedHour: any;
  selectedMin: any;
  serviceStyleId: string;
  serviceStylePrice: number;
  status: any;
  fromTime: string;
  toTime: string;
  alaCarteTotal: number;
  comboTotal: number;
  mealPrepTotal: number;
  giftItemTotal: number;
  orderItemType: number[];
}

export interface IOrderGenieInfo {
  genieId: string
  genieName: string
  genieEmail: string
  geniePhoneNumber: string
  genieImagePath: string
}

export interface IOrderCustomerInfo {
  customerId: string
  customerName: string
  customerEmail: string
  customerPhoneNumber: string
  customerAddreddId: string
  customerAddress: string
  isHostCustomer: boolean
}

export interface IOrderPaymentInfo {
  giftId: any
  giftCardDiscount: any
  couponId: any
  couponDiscount: any
  cgWallet: any
  payLaterAmount: any
  payLaterId: any
  stripCreditCardId: string
}

export interface IOrderTipForGenie {
  orderTipId: any
  price: number
  orderId: string
  status: number
  stripeCustomerId: any
  creditCardId: any
  percentage: number
  createdOn: string
}
