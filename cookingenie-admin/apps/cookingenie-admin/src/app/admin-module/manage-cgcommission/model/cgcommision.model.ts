export interface ICGCModel {
  globalCommissionId: string;
  cgCommission: number;
  lkValueType: number;
  isActive: boolean;
  createdOn: Date;
}

export interface IFilterModel {
  page?: number;
  perPage?: number;
}

export interface IInsertCGCommissionModel {
  commissionType: any;
  commission: any;
}
