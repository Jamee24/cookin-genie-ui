/* eslint-disable @typescript-eslint/no-explicit-any */
import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import * as CryptoJS from 'crypto-js';
import { EncryptKey } from '../../config/constants';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root'
})
export class SessionStorageService {

  constructor(
    @Inject(PLATFORM_ID) private platformId: object
  ){}

  public saveDataWithoutEncrypt(key: string, value: any) {
    if (isPlatformBrowser(this.platformId))
      sessionStorage.setItem(key, value);
  }

  public getDataWithoutEncrypt(key: string) {
    return isPlatformBrowser(this.platformId) ? sessionStorage.getItem(key) : '';
  }

  public saveData(key: string, value: any) {
    if (isPlatformBrowser(this.platformId))
     sessionStorage.setItem(key, this.encrypt(value));
  }

  public getData(key: string) {
    const data = isPlatformBrowser(this.platformId) ? sessionStorage.getItem(key) || "" : '';
    return this.decrypt(data);
  }
  public removeData(key: string) {
    if (isPlatformBrowser(this.platformId))
      sessionStorage.removeItem(key);
  }

  public clearData() {
    if (isPlatformBrowser(this.platformId))
      sessionStorage.clear();
  }

  private encrypt(txt: string): string {
    return CryptoJS.AES.encrypt(txt, EncryptKey).toString();
  }

  private decrypt(txtToDecrypt: string) {
    return CryptoJS.AES.decrypt(txtToDecrypt, EncryptKey).toString(CryptoJS.enc.Utf8);
  }

}
