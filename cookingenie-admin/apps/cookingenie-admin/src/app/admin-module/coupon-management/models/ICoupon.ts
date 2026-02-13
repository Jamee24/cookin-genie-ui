import { Guid } from 'guid-typescript';

export interface ICouponEditModel {
  id: Guid;
  code: string;
  createdBy: number;
  validFrom: any;
  validTill: any;
  discountType: number;
  discountValue: number;
  applicationRuleType: number;
  maxUseCount: number;
  maxUserCount: number;
  minOrderValue: number;
  isActive: boolean;
  createItemApplicableCoupleCommand: Array<ICreateItemApplicableEditModel>;
  createGenieApplicableCoupleCommand: Array<ICreateGenieApplicableEditModel>;
}

export interface ICreateItemApplicableEditModel {
  id: Guid;
  value: number;
  text: string;
  genieName: string;
}

export interface ICreateGenieApplicableEditModel {
  id: Guid;
  value: number;
  text: string;
  genieName: string;
}
