import { Guid } from 'guid-typescript';
export interface DisburseToPayeeModel {
  DisbursementId: [];
}
export interface UpdateDisbursementDetailModel {
  DisbursementId: Guid;
  OrderDisbursementId: Guid;
  CGCommission: number;
  DisbursementAmount: number;
  OrderNo: string;
  PayeeId: Guid;
  TotalPayAmount: number;
  MiscellaneousAmount: number;
}
// export interface AdminDisbursementFilter {
//   Page: number;
//   PerPage: number;
//   GenieId: string;
//   StartDate: string;
//   EndDate: string;
//   GropuBy: number;
//   StatusId?: number;
//   OrderNo?: number;
//   SearchByName:string;
// }
export interface DisbursementModel {
  globalCommissionId: string;
  totalRecord: number;
  orderNo: string;
  orderId: Guid;
  customerName: string;
  genieName: string;
  genieImage: string;
  genieEmail: string;
  geniePhoneNumber: string;
  orderAmount: number;
  advanceAmount: number;
  disburseFor: string;
  cGCommission: number;
  disbursementAmount: number;
  totalPayAmount: number;
  genieId: Guid;
  miscellaneousAmount: number;
  disbursementId: Guid;
  orderDisbursementId: Guid;
  collection: Array<DisbursementModel>;
}
