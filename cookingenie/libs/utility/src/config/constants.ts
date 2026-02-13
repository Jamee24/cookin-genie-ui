import { Injectable, PLATFORM_ID } from '@angular/core';
export const RoleTypes = {
  Admin: 1,
  Chef: 2,
  Customer: 3
}
export const RoleGuardTypes = {
  Admin: "Admin",
  Chef: "Chef",
  Customer: "Customer"
}
export const EnquiryType = {
  genieSearch: 10,
  customerSupport: 11
}
export const TRACK_DESK = 'trackDeskData';
export const EMPTY_GUID = '00000000-0000-0000-0000-000000000000';
export const DefaultPageSize = 10;
export const DefaultPageSize1 = 5;
export const DefaultMaxComboPortion = 16;
export const GiftTypes = [{ id: 1, value: "Promotion" }, { id: 2, value: "Purchased" }];
export const CartItemTypeList = [{ id: 1, value: "Dish" }, { id: 2, value: "Gift" }, { id: 3, value: "Combo" }];
export const EncryptKey = "!@#$YAT";
export const DecryptKey = "!@#$YCT";
export const LoggedUser = "LoggedUser";
export const UserAvatar = "UserAvatar";
export const TokenName = "CookingGenie_AuthToken";
export const RefreshTokenName = "RefreshToken";
export const RememberMe = "RememberMe";
export const popupsize: 'sm' | 'lg' = 'lg';
export const searchHistory = "searchHistory";
export const lsfilters = "filters";
export const lszipCode = "zipCode";
export const defaultZipCode = ''
export const lsuiVersion = 'ui-version';
export const lsprofileActiveTabs = 'profileActiveTabs';
export const lsreguid = 'reguid';
export const lsSelectedAddress = 'selectedAddress';
export const lsClientAddress = 'clientAddress';
export const lsgiftexp = 'lsgiftexp';
export const lsCoupon = 'Coupon';
export const lsReferral = 'Referral';
export const lsGuid = 'Guid';
export const lsCartId = 'cartId';
export const lsOtp = 'OtpValidate';
export const lsRedirectToPage = 'redirectToPage';
export const lsSearch = 'Search';
export const scheduleTimeSlot = 120;
export const exploreMenuFilter = 'hasEploreMenuFilter';
export const exploreChefFilter = 'hasEploreChefFilter';
export const loginWithVerificationCode = 'login_verification';
export const addressType = [{ value: 4, text: "Home" }, { value: 5, text: "Office" }, { value: 6, text: "Other" }];
export const defaultFilterValue = '{"zipCode":"","portion":null,"groupBy":1,"sortBy":1,"fexiableDate":null,"categoryId":[],"availableDate":[],"genieId":[],"tagId":[],"cuisineId":[],"cartkey":null,"page":1,"perPage":100,"startDate":null,"endDate":null}';
export const SURVEY_QUESTIONNAIRES = [{ id: 1, question: 'I have special dietary needs.', selected: false, children: [] },
{ id: 2, question: 'Technical issues.', selected: false, children: [] }, { id: 3, question: 'Not enough food choices.', selected: false, children: [] },
{ id: 4, question: "Schedule doesn't work for me.", selected: false, children: [] },
{ id: 5, question: 'Other', selected: false, children: [{ id: 1, value: '' }] }];
export const ButtonTextClass = {
  cancelButton: "Cancel",
  okButton: "Ok",
  yesButton: "Yes",
  noButton: "No"
};
export const IdentityParam = {
  client_id: 'CustomerApp',
  client_verification_code: 'CustomerOtp',
  grant_type: 'password',
  scope: 'CookinGenieApi offline_access',
  refresh_token: 'refresh_token',
  client_secret: '49C1A7E1-0C79-4A89-A3D6-A37998FB86B0'
};
export const IdentityRememberMeParam = {
  client_id: 'CustomerApp',
  grant_type: 'password',
  scope: 'CookinGenieApi offline_access',
  refresh_token: 'refresh_token',
  client_secret: '49C1A7E1-0C79-4A89-A3D6-A37998FB86B0'
};
export const ModelTitleClass = {
  removeCart: "Discard selected genie items?",
  pleaseConfirm: "Please Confirm",
  alert: "Alert"
};
export const ModelMessageClass = {
  duplicateitem: "@ has already been added to your cart.",
  multiplechef: "Your cart contains dishes from #. Do you want to discard the selection and add dishes from @ ?",
  clientSuggested: "Complete order with current selection or discard & begin a new order with a new genie. Each genie needs a separate order from you"
}
export const CommunicationType = {
  byInstagram: "Sent by Instagram",
  byFacebook: "Sent by Facebook",
  byText: "Sent by Text",
  byEmail: "Sent by Email"
}
export const FlutterRedirectEvents = {
  explore: "explore",
  exploreChef: "exploreChef",
  profile: "profile",
  myorder: "myorder",
  billing: "billing",
  address: "address",
  referrals: "referrals",
  preference: "preference",
  feedback: "feedback",
  giftExperience: "gift-experience",
  aboutUs: "about-us",
  faq: "faq",
  home: "home",
  app: "app"
}

export const OrderStatusType = {
  upcoming: 22,
  ongoing: 23,
  completed: 24,
  cancelled: 25,
}

export const OrderType = {
  dish: 1,
  gift: 2,
  combo: 3,
  mealPrep: 4
}


// DATE FORMATS
export const DEFAULT_DATE_SINGLE_DAY = "d";
export const DEFAULT_DATE_YEAR_MONTH_DAY = "yyyy-MM-d";
export const DEFAULT_DATE_YEAR_MONTH_DAYS = "yyyy-MM-dd";
export const DEFAULT_DATE_DAY_MONTH_YEAR = "dd-MM-yyyy";
export const DEFAULT_DATE_MONTH_DAY_YEAR = "MM/dd/yyyy";
export const DEFAULT_DATE_ISO = "yyyy-MM-dd'T'HH:mm:ss";
export const DEFAULT_DATE_ISO_WITHOUT_SECONDS = "yyyy-MM-dd'T'HH:mm";
export const DEFAULT_DATE_DAY_OF_WEEK = "EEE";
export const DEFAULT_DATE_DAY_OF_WEEK_2 = "EEEEEE";
export const DEFAULT_DATE_MONTH = "MMMM";
export const DEFAULT_DATE_CALENDAR_YEAR = "yyyy";
export const DEFAULT_DATE_MONTH_DAYOFMONTH_YEAR = "MMMM dd, yyyy";


export enum Statuses {
  UNINITIALIZED = 'uninitialized',
  LOADING = 'loading',
  LOADED = 'loaded',
}

export enum AddressTypeId {
  HOME = 4,
  OFFICE = 5,
  OTHER = 6,
  RENTAL = 15,
  FRIENDS_FAMILY = 16
}

export enum AddressType {
  HOME = 'Home',
  OFFICE = 'Office',
  OTHER = 'Other',
  RENTAL = 'Rental',
  FRIENDS_FAMILY = 'Friends and family'
}

export const AddToCartMessage = {
  1: 'The dish is added to cart.',
  2: 'The dish has already been added to your cart.',
  4: 'The genie is no longer in service. Please try another genie.',
  5: 'The combo is no longer to serve. Please try another combo.'
}

export const FLOATING_CART_HIDDEN_LIST = [
  '/checkout',
  '/genie'
];

export const DISH_COUNT_THRESHOLD = 15;

export enum CHECKBOX_STATES {
  Unchecked = "unchecked",
  Indeterminate = "indeterminate",
  Checked = "checked"
}

export enum PLATFORM_TYPE {
  CookinGenie = 1,
  Genie = 2,
  Order = 3
}

export enum QUESTION_TYPE {
  MultiSelect = 1,
  Rating = 2,
  SingleSelect = 3,
  Text = 4,
}
