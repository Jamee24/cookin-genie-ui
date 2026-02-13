export interface IgiftCertificate {
  id: any;
  name: string;
  giftPrice: any;
  qty: any;
  giftCertificateValidity: IGiftCertificateValidity;
  fileId: any;
  filePath: any;
  fileModel: null;
  giftType: any;
  isActive: any;
  categoryId: any;
  relativeOrder: any;
}

export interface IGiftCertificateValidity {
  validFrom: any;
  validTo: any;
}

export const GiftTypes = [
  { id: 1, value: 'Promotion' },
  { id: 2, value: 'Purchased' },
];

export interface IAssignGiftCertificate {
  giftId: any;
  giftDetailId: any;
  assigneeName: any;
  assigneePhone: any;
  assigneeEmail: any;
  assignType: any;
}

export const GiftAssingType = [
  { id: 1, value: 'Manual' },
  { id: 2, value: 'Through Printout' },
];
export interface IgiftCategory {
  id: any;
  name: string;
  description: any;
  relativeOrder: any;
  fileId: any;
  filePath: any;
  fileModel: null;
  isActive: any;
}
