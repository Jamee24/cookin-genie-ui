export interface GiftCategory {
  totalRecord: number;
  id: string;
  name: string;
  description: string;
  relativeOrder: number;
  fileId: string;
  filePath: string;
  srcFilePath: string | null;
  isActive: boolean;
  templateCount: number;
  createdOn: string;
  gifTemplateViewModel: GiftCardDetail[];
}

export interface GiftCardDetail {
  templateName: string;
  fileId: string;
  filePath: string;
  srcFilePath: string | null;
  id: string;
  isActive: boolean;
  imagePath: string | null;
  actualPath: string;
  srcImagePath: string | null;
  srcActualPath: string | null;
  relativeOrder: number;
  createdOn: string;
  categoryId: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: any | null;
}

export class GiftCardPayload {
  giftType?: number;
  orderBy?: string | null;
}

export interface PopularGiftCard {
  giftCount: number;
  giftId: string;
  giftImagePath: string;
  giftName: string;
}

export interface GiftCard {
  id: string;
  name: string;
  qty: number;
  giftPrice: number;
  giftType: number;
  filePath: string;
  isActive: boolean;
}
