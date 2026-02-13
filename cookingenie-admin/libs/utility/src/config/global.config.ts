import { Injectable } from '@angular/core';
export const RoleTypes = {
  Admin: 1,
  Chef: 2,
  Customer: 3,
  SubAdmin: 9,
};
export const RoleGuardTypes = {
  Admin: 'Admin',
  Chef: 'Chef',
  Customer: 'Customer',
  SubAdmin: 'Sub-Admin',
};

export const DefaultPageSize = 10;
export const DefaultPageSize1 = 5;
export const DefaultMaxComboPortion = 16;
export const ImageType = {
  ProfileImage: 'ProfileImage',
  OrderImage: 'OrderImage',
  DishImage: 'DishImage',
  TagImage: 'TagImage',
  GenieImage: 'GenieImage',
  CustomerKitchenImage: 'CustomerKitchenImage',
  GenieOrderImage: 'GenieOrderImage',
  CustomerOrderImage: 'CustomerOrderImage',
  GiftImage: 'GiftImage',
};
export const LoggedUser = 'LoggedUser';
export const UserAvatar = 'UserAvatar';
export const TokenName = 'CookingGenie_AuthToken';
export const popupsize: 'sm' | 'lg' = 'lg';
export const DiscountTypes = [
  { id: 1, value: 'Fixed' },
  { id: 2, value: 'Percentage' },
];
export const ApplicationRuleType = [
  { id: 1, value: 'No Restriction' },
  { id: 2, value: 'Specific Dish' },
  { id: 3, value: 'Specific Genie' },
];

export const scheduleTimeSlot = 120;
export const EncryptKey = '!@#$YAT';
export const DecryptKey = '!@#$YCT';
export const ButtonTextClass = {
  cancelButton: 'Cancel',
  okButton: 'Ok',
  yesButton: 'Yes',
  noButton: 'No',
};
export const IdentityParam = {
  client_id: 'AngularApp',
  grant_type: 'password',
  scope: 'CookinGenieApi',
  client_secret: '49C1A7E1-0C79-4A89-A3D6-A37998FB86B0',
};
export const ModelTitleClass = {
  removeCart: 'Discard selected genie items?',
  pleaseConfirm: 'Please Confirm',
  alert: 'Alert',
};

export const ModelMessageClass = {
  duplicateitem: '@ has already been added to your cart.',
  multiplechef:
    'Your cart contains dishes from #. Do you want to discard the selection and add dishes from @ ?',
  clientSuggested:
    'Complete order with current selection or discard & begin a new order with a new genie. Each genie needs a separate order from you',
};
export const addressType = [
  { value: 4, text: 'Home' },
  { value: 5, text: 'Office' },
  { value: 15, text: 'Rental' },
  { value: 16, text: 'Friends & Family' },
  { value: 6, text: 'Other' },
];

export const ApplicationConstant = {
  GlobalPermissions: {
    Dashboard: 'c1679f65-d603-49ec-8ca5-8a5374e1a3e1',
    ManageCustomer: 'c1679f65-d603-49ec-8ca5-8a5374e1a3e2',
    Genie: 'c1679f65-d603-49ec-8ca5-8a5374e1a3e3',
    Order: 'c1679f65-d603-49ec-8ca5-8a5374e1a3e4',
    Enquiry: 'c1679f65-d603-49ec-8ca5-8a5374e1a3e5',
    Carts: 'c1679f65-d603-49ec-8ca5-8a5374e1a3e6',
    ExitSurvey: 'c1679f65-d603-49ec-8ca5-8a5374e1a3e7',
    CouponManagement: 'c1679f65-d603-49ec-8ca5-8a5374e1a3e8',
    MenuManagement: 'c1679f65-d603-49ec-8ca5-8a5374e1a3e9',
    GiftCertificates: 'c1679f65-d603-49ec-8ca5-8a5374e1a3f1',
    ManageSetting: 'c1679f65-d603-49ec-8ca5-8a5374e1a3f3',
    ChefSpecials: '6129c981-197c-4254-9d25-bfc5260fcef7',
    Payments: '6129c981-197c-4254-9d25-bfc5260fcef5',
    TipOfTheDay: '6129c981-197c-4254-9d25-bfc5260fcef1',
    Referral: '6129c981-197c-4254-9d25-bfc5260fcef9',
    MealPrep : 'e0058c3c-f416-4a5b-b99d-06250144c04b',
  },
};

export const GenieStatusTypes = {
  Reviewed: 2,
  Active: 4,
  Inactive: 3,
};

export const GenieStatusType = {
  online: 1,
  offline: 2,
  in_review: 3,
};

export const GenieMenuType = {
  Alacarte : 1,
  ChefSpecial : 2,
  MealPrep : 3
}

export enum CHECKBOX_STATES {
  Unchecked = 'unchecked',
  Indeterminate = 'indeterminate',
  Checked = 'checked',
}

export const OrderStatusType = {
  upcoming: 22,
  ongoing: 23,
  completed: 24,
  cancelled: 25,
};

export const MenuType = {
  aLaCarte: 1,
  chefSpecial: 2,
  mealPrep: 3,
}

export const OrderType = {
  dish: 1,
  gift: 2,
  combo: 3,
  mealPrep: 4
}

// DATE FORMATS
export const DEFAULT_DATE_SINGLE_DAY = 'd';
export const DEFAULT_DATE_YEAR_MONTH_DAY = 'yyyy-MM-d';
export const DEFAULT_DATE_YEAR_MONTH_DAYS = 'yyyy-MM-dd';
export const DEFAULT_DATE_DAY_MONTH_YEAR = 'dd-MM-yyyy';
export const DEFAULT_DATE_MONTH_DAY_YEAR = 'MM/dd/yyyy';
export const DEFAULT_DATE_ISO = "yyyy-MM-dd'T'HH:mm:ss";
export const DEFAULT_DATE_ISO_WITHOUT_SECONDS = "yyyy-MM-dd'T'HH:mm";
export const DEFAULT_DATE_DAY_OF_WEEK = 'EEE';
export const DEFAULT_DATE_DAY_OF_WEEK_2 = 'EEEEEE';
export const DEFAULT_DATE_MONTH = 'MMMM';
export const DEFAULT_DATE_CALENDAR_YEAR = 'yyyy';
export const DEFAULT_DATE_MONTH_DAYOFMONTH_YEAR = 'MMMM dd, yyyy';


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

export enum REVIEW_TYPE{
  View,
  Edit,
  Add
}
