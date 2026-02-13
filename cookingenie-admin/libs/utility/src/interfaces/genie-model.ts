import { RoleTypes } from "../config/global.config";
import { FileContentModel } from "./filecontent-model";
import { PersonModel } from "./person-model";

export interface IGenieModel {
  fileId?: string;
  fileModel?: any;
  genieId?: any;
  leadTime?: any;
  coverageArea?: any;
  partiallySaved?: any;
  sequenceNo?: any;
  story?: any;
  firstName?: any;
  lastName?: any;
  email?: any;
  phoneNumber?: any;
  password?: any;
  roleId?: any;
  addressModel: IAddressModel;
  serviceArea?: any;
  serviceStyle: any;
  isActive?: boolean;
  rating?: any;
  reviewCount?: number;
  minimumOrderValue?: any;
  globalCommissionModel: ICGCommission;
  maxCategoryAllowed: number | null;
  maxDishAllowed: number | null;
  dateOfBirth: any;
  statusId: boolean;
  allowActiveGenie: boolean;
  //dishRestriction?:IDishAllowed;
  statusReason: any;
  isUpcomingOrder?: boolean;
  isEvaluated?: boolean;
}
export interface ICGCommission {
  commissionType: number;
  commission: number | null;
}
//export interface IDishAllowed{
//  maxCategoryAllowed:number;
//  maxDishAllowed:number;
//}
export interface ICustomerModel {
  id?: any;
  email?: any;
  IsNew: any;
  RoleId: any;
  phoneNumber?: any;
  firstName?: any;
  lastName?: any;
  Password: any;
  referralCode?: any;
  addressModel?: IAddressModel;
  referralRequest: any;
}

export interface INameModel {
  firstName: any;
  lastName: any;
}

export interface IAddressModel {
  addressId?: any;
  addressLine1?: any;
  addressLine2?: any;
  addressType?: any;
  cityId?: any;
  zipCode?: any;
  zipId?: any;
  stateId?: any;
  countryId?: any;
  latitude?: any;
  longitude?: any;
  StateName?: string;
  StateShortName?: string;
  CityName?: string;
  Latitude: any;
  Longitude: any;
}
export interface IUserDateTime {
  date?: string;
  id?: any;
  fromTime?: string;
  toTime?: string;
}

export interface IDishModel {
  cusineName?: string;
  discount?: number;
  id?: any;
  ingretiant?: any;
  instruction?: any;
  itemId?: any;
  itemImage?: string;
  itemName?: string;
  portion?: number;
  price?: number;
  price4?: number;
  price8?: number;
  rawMaterial?: any;
  portionPriceList: any;
  categoryName?: string;
  categorySequence?: number;
}

export interface IAddPaymentMethodModel {
  userId?: any;
  payoutDetails?: IPayoutDetails;
  userDetails?: IUserDetails;
}

export interface IPayoutDetails {
  payoutMethod?: string;
  phoneNo?: string;
  emailId?: string;
  achRoutingNumber?: string;
  achAccountNumber?: string;
  achAccountType?: string;
  isDefault?: boolean;
  bankName?: string;
}

export interface IUserDetails {
  email?: string;
  countryCode?: string;
  phoneNumber?: string;
  firstName?: string;
  lastName?: string;
  userName?: string;
}
export interface IGenieCoverImage {
  fileModel?: any;
  genieId?: any;
}

export interface IGenieAvailabilityModel {
  ZipCode: string | null;
  SelectedDate: SelectedDate;
  GenieName: string | null;
  Page: number;
  PerPage: number;
}

export interface SelectedDate {
  PreferredDate: Date | string;
  StartDate: Date | string;
  EndDate: string | null;
  Deviation: number;
  Duration: number | null;
  ToTime: string | null;
  FromTime: string | null;
}


export class GenieModel {
  constructor() {
    this.filemodel = new FileContentModel();
    this.PersonEditModel = new PersonModel();
    this.RoleId = RoleTypes.Chef;
  }
  filemodel: FileContentModel;
  IsActive: boolean = true;
  FileId: any;
  PersonEditModel: PersonModel;
  RoleId: any;
}
