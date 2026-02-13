export interface IReferralModel {
  page?: number;
  perPage?: number;
  searchKey?: string;
  emailSearch?: string;
  statsFromDate?: string;
  statsToDate?: string;
  statsYear?: number;
  referralMax?: number;
  referralMin?: number;
  referralCashMax?: number;
  referralCashMin?: number;
  referralRequestFromDate?: string;
  referralRequestToDate?: string;
}

export interface IReferralStatsModel {
  cgCash?: number;
  referralCompletedCount?: number;
  referralCount?: number;
  referralOrderCount?: number;
  referralPendingCount?: number;
}
