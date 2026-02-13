import * as CryptoJS from 'crypto-js';
import { EncryptKey } from './global.config';
export class zipSearchFilterModel {
  zipCode: string;
  MenuItemId: any;
  genieIds: Array<any>;
  cusineIds: Array<any>;
  dateRange: any;
  guid: string;
  constructor(private _zip: string) {
    if (localStorage.getItem('Guid') != null) {
      this.guid = CryptoJS.AES.decrypt(
        localStorage.getItem('Guid'),
        EncryptKey
      ).toString(CryptoJS.enc.Utf8);
    }
    this.zipCode = _zip;
    this.genieIds = [];
    this.MenuItemId = '';
    this.cusineIds = [];
    this.dateRange = null;
  }
}

export interface IzipSearchFilter {
  zipCode: string;
  MenuItemId: any;
  genieIds: Array<any>;
  cusineIds: Array<any>;
  dateRange: Array<any>;
  guid: string;
}

export interface IMenus {
  id: number;
  image?: string;
  imageType?: string;
  title: string;
}
