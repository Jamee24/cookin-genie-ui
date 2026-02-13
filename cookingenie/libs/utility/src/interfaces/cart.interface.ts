import { MealPrep } from './meal-prep-interface';
import { IDietary } from "./dietary.interface";

export type DishActions = 'add' | 'update' | 'update_portion' | 'update_instruction' | 'remove_instruction' | 'delete';
export interface CartStreamUpdate {
  updateType?: DishActions;
  type?: CartItemType;
  data?: CartUpdateStreamData;
}

export interface CartUpdateStreamData {
  cartDetailId?: string | null,
  itemId?: string,
  portionSize?: number,
  genieId?: string;
}

export interface CartItemPayload extends AddToCartItem, DeviceInfo {
  cartId: string;
  customerId: string;
}
export interface AddToCartItem {
  genieId: string;
  genieName?: string;
  genieImagePath?: string | null;
  itemType: CartItemType;
  itemId: string;
  itemName?: string;
  instruction?: string;
  portionSize: number;
  price?: number; // Required for Gift Card
  recipientName?: string; // Required for Gift Card
  cartComboItemEditDetail?: ComboDetail[]; // Required for Combo
  giftCardCommunicationModel?: GiftCardCommunication[]; // Required for Gift Card
  modeType?: string;
  courseWithNoDish?: string;
  cartItemId?: string;
}
export interface DeviceInfo {
  browser: string;
  device: string;
  ipAddress: string;
}

export interface AddToCartComboItems {
  payload: AddToCartItem,
  type: string;
}

export interface CartSlot {
  date: string;
  time: string;
}

export enum CartItemType {
  Dish = 1,
  Gift = 2,
  Combo = 3,
  MealPrep = 4,
}
export interface GiftCardCommunication {
  communicationType: number;
  communicationValue: string;
}
export interface ComboDetail {
  itemId: string;
  isExtraDish: boolean;
  instruction?: string;
  price?: number; // Need price in case of IsExtraCost true
  perPortionPrice?: number;
}
// Cart Response
export interface Cart {
  addressId: string;
  availablityDate: string;
  avaliableId: string;
  basketDetails: CartDishItem[];
  basketGiftDetailModel: CartGiftCardItem[];
  cartDietaryCollection: IDietary[];
  comboItemList: CartComboItem[];
  mealPrepCollection: CartMealPrepItem[];
  customerAddress: string;
  fromTime: string;
  toTime: string;
  genieAliasName: string;
  genieId: string;
  genieName: string;
  id: string;
  imagePath: string;
  selectedHour: string;
  selectedMin: string;
  servicePortion: number;
  servicePrice: number;
  serviceType: string;
  serviceStyleId: string;
  serviceFee:number;
  totalAmount: number;
  totalItemAmount: number;
  minimumOrderValue: number;
  serviceStyleAmount: number;
  giftItemAmount: number;
  genieImagePath?: string;
}
export interface CartGiftCardItem {
  cardCount: number;
  communicationType: 'Email' | 'Text';
  giftCardCommunicationModel?: GiftCardCommunication[];
  giftCardCountDropDown: GiftCardDropdown[];
  giftCode: string;
  giftName: string;
  id: string;
  imagePath?: string;
  instructionNote?: string | null;
  price: number;
  priceperCount: number;
  recipientName: string;
  pricePersonList: PricePersonInfo[];
}
export interface GiftCardDropdown {
  value: string | number;
  text: string | number;
  isSelected: boolean;
}
export interface CartComboItem {
  categoryCollection: any[];
  collection: any[];
  comboBannerImage?: string;
  comboId: string;
  comboName: string;
  id: string;
  instruction: string | null;
  itemPriceForGenie: number;
  portionPriceJson: PricePersonInfo[];
  portionSize: number;
  price: number;
}
export interface CartDishItem {
  categoryId: string;
  categoryName: string;
  categorySequence: number;
  createdOn: string;
  cuisineName: string;
  discountPrice: number;
  dishAliasName: string;
  finalPrice: number;
  genieAliasName: string;
  id: string;
  imagePath?: string;
  instructionNote?: string;
  itemTypeId: number;
  menuItemId: string;
  menuItemName: string;
  portionPriceJson: PricePersonInfo[];
  portionSize: number;
  price: number;
}

export interface CartMealPrepItem {
  id: string;
  // mealPrepId: string;
  // mealPrepName: string;
  itemName: string;
  itemId: string;
  bannerImage: string;
  portionSize: number;
  price: number;
  itemPriceForGenie: number;
  mealPrepPortionPriceJson: PricePersonInfo[]
}

export interface PricePersonInfo {
  isCartPortion?: boolean;
  portion: number;
  price: number;
  isOrderPortion?: boolean;
}
export interface AddToCartResponse {
  status: AddToCartResponseType;
  message: string;
  cartId: string;
}
export enum AddToCartResponseType {
  Success = 1,
  DuplicateDish,
  AnotherGenie,
  GenieOffLine,
  DishOffLine,
  MaxCategoryRestriction,
  MaxDishRestriction,
  AlacartOrCombo,
}
export type CartItem = CartDishItem | CartComboItem | CartGiftCardItem;

export interface CouponPayload {
  cartId: string;
  orderTotalAmount: number;
  giftCode?: string | null;
  couponCode?: string | null;
  isWallet: boolean;
  customerId: string;
  email: string| null;
}

export interface ApplyCouponResponse {
  orderTotalAmount: number;
  amountAfterDiscount: number;
  wallet: RedemptionResponse | null;
  coupon: RedemptionResponse | null;
  giftCard: RedemptionResponse | null;
  serviceFee: number;
}

export interface RedemptionResponse {
  id: string;
  calculatedAmount: number;
  value: number;
  redeemAmount: number;
  remainingAmount: number;
  successMessage: string;
}

export interface GiftCardResponse {
  id: string;
  calculatedAmount: number;
  value: number;
  redeemAmount: number;
  remainingAmount: number;
  successMessage: string;
}

export type CouponType = 'add_coupon' | 'add_gift_card' | 'del_coupon' | 'del_gift_card' | 'update_coupon' | 'update_gift_card';

export interface CouponChangeEvent {
  type: CouponType;
  value: string;
  name?: string;
}

export interface DiscountInfo {
  coupon?: number;
  giftCard?: number;
  tip?: number;
  remaining?: number;
}

export interface CardInfo {
  stripeCardId: string;
  stripeCustomerId: string;
  cardNo: string;
  cardAmount?: number;
  expMonth?: number;
  expYear?: number;
}

export interface CouponInfo {
  couponId: string;
  couponDiscount: number;
  couponCode: string;
}

export interface GiftCardInfo {
  giftCardId: string;
  giftCardDiscount: number;
  giftCode: string;
}

export interface WalletInfo {
  amount: number;
}

export interface BookSlotPayload {
  cartId?: string;
  avaliablityDate: string;
  toTime: string;
  genieId: string;
  orderId?: string;
  portionSize: number;
  itemType?: number;
}

export interface IMealPrepDayDishes {
  day: string;
  categories: IMealPrepDayDishesCategories[];
}
export interface IMealPrepDayDishesCategories {
  name: string;
  dishes: string[];
}
export interface ValidateOrderResponse {
  isBookedSlotPassedOut: boolean;
  isGenieActive: boolean;
  isScheduleConflict: boolean;
}
export interface IMealPrepDayDishes {
  day: string;
  categories: IMealPrepDayDishesCategories[];
}
export interface IMealPrepDayDishesCategories {
  name: string;
  dishes: string[];
}

export interface CartGenieData {
  genieName: string;
  genieId: string;
  genieAliasName?: string;
  imagePath?: string;
  minimumOrderValue?: number;
}
