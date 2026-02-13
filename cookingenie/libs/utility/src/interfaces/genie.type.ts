import { SearchDate } from "./search.type";

export interface Genie extends GenieBasicInfo {
  aboutMe: string;
  rating: number;
  city: string | null;
  state: string | null;
  totalDish: number;
  isActive: boolean;
  serviceList: GenieServiceStyle[];
  dishImagePath: string[];
  coverImages: GenieCoverImage[];
  cuisines: string[];
  category: string[];
  dishCount?: number;
  comboCount?: number;
  mealPrepCount?: number;
  minimumOrderValue?: number;
}

export interface GenieBasicInfo {
  genieId: string;
  genieName: string;
  genieImagePath: string | null;
}

export interface GenieServiceStyle {
  serviceStyleId: string;
  genieId: string;
  serviceStyleName: string;
  serviceStylePrice: number;
}

export interface GenieTagInfo {
  icon: string;
  color: string;
  label: string;
  event?: null;
  name?: string;
}

export interface GenieReview {
  rating: number;
  review: string;
  customerName: string;
  genieName: string;
  reviewDate: string;
  customerImage: string;
}

export interface GenieAvailablePayload {
  genieId: string;
  portionSize?: number;
  serviceStyleId?: string | null;
  serviceStylePortion?: number;
  itemType?: number;
}

export interface DateRange {
  startDate?: string;
  endDate?: string;
  deviation?: number | null;
  preferredDate?: string | null;
  duration?: number | null;
}
export interface GenieAvailabilityPayload extends GenieAvailablePayload {
  selectedDate?: DateRange
}
export interface GenieTimeSlotsPayload extends GenieAvailablePayload {
  scheduleDate: string;
  orderId?: string | null;
}


export interface GenieMenuPayload {
  genieId: string,
  orderId?: string,
  cartKey?: string
}

export enum GenieMenuType {
  ALACARTE_MENU,
  COMBO_MENU,
  MEAL_PREP_MENU
}


export interface GenieCoverImage {
  coverImage: string,
  fileTypeId: number
}
