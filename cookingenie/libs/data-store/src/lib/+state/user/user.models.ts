import { Statuses } from "@cookingenie/utility";

/**
 * Interface for the 'User' data
 */
// export interface UserEntity {
//   id: string | number; // Primary ID
//   name: string;
// }


export interface UserEntity {
  firstName: string;
  lastName: string;
  fullName: string;
  userId: string;
  roleName: string;
  dateOfBirthday:Date;
  anniversaryDate:Date;
  fileId: string;
  roleId: number;
  filePath: string;
  phone: string;
  email: string;
  referralCode?: string;
  permissionList?: null;
  isGeneratedPassword?: boolean;
  hasSignedAgreement?: boolean;
  onBoardingStatusModel?: null;
  customerName: string;
  areaCode: string;
  featureNote: string;
  preference: string;
  gender: number;
  otherInfo: string;
  orderCount: number;
  isOptedForTextMessages: boolean;
  serviceFeePercent:string;
}

export interface UserState {
  data: UserEntity | null;
  status: Statuses
}
