export interface IReferModel {
  name?: string;
  communication?: string;
  referralCode?: string;
  deliveryBy?: string;
  isAnonymous?: boolean;
  userId?: string;
  referrarEmail?: string;
  userEmail: string;
  requestedOn?: string;
}

export interface IReferralStatus {
  cashWallet?: number;
  pending?: number;
  success?: number;
}

export interface IReferralEarning {
  userName?: string;
  userEmailPhone?: string;
  amount?: number;
  totalRecord?: number;
  orderPlacedOn?: any;
  userId?: any;
}

export interface IUserReferrals {
  name: string
  communication: string
  userEmail: string
  userPhone: string
  status: string
  requestedOn: string
  totalRecord: number
  deliveryBy: string
}

export interface IReferralAmount {
  existingCustomer: number;
  referralCustomer: number;
}

export interface IReferralCode {
  referralCode: string;
  userId: string;
}

export interface IReferralResponse {
  message: string;
  userId: string;
  success: boolean;
}
