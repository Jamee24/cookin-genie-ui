export interface IDietary {
  dietaryId?: string,
  name?: string,
  sequenceNo?: number,
  isSelected?: boolean,
  otherDescription?: null | string,
  customerId?: string,
  customerPreference?: string
}


export interface IServiceStyle {
  id: string;
  serviceType: string;
  servicePrice: number;
  servicePortion: number;
  sequenceNo: number;
  mobileDescription?: string;
  customerDescription?: string;
}
