/* eslint-disable @typescript-eslint/no-explicit-any */
import { Injectable } from '@angular/core';
import {
  HttpWrapperService,
  IHttpRequestOptions,
} from '../http-wrapper.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class GiftsManagementService {
  public marketingPath = 'm/GiftCertificate';
  constructor(private _httpWrapper: HttpWrapperService) {}

  getFreeGiftList(data: any): Observable<any> {
    const url = `${this.marketingPath}/FreeGiftList`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }
  getGiftCategory(data: any): Observable<any> {
    const url = `${this.marketingPath}/List/Category`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }
  getGCTemplateFilterByCategory(id: any): Observable<any> {
    const url = `${this.marketingPath}/category/${id}/Template`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  getPurchasedGiftList(data: any): Observable<any> {
    const url = `${this.marketingPath}/PurchasedGiftList`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  getGiftUtilizationDetail(data: any): Observable<any> {
    const url = `${this.marketingPath}/FreeGiftUtilizationList`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  insertGiftCertificate(data: any): Observable<any> {
    const url = `${this.marketingPath}/Save`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  getGiftCertificateTemplates(data: any): Observable<any> {
    const url = `${this.marketingPath}/GiftTemplateList`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }
  getGiftCertificateById(data: any): Observable<any> {
    const url = `${this.marketingPath}/GetGiftCertificateById`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  assignedGiftCertificate(data: any): Observable<any> {
    const url = `${this.marketingPath}/Assign`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }
  insertGiftCategory(data: any): Observable<any> {
    const url = `${this.marketingPath}/Category`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }
  deleteGiftCertificate(data: any) {
    const url = `${this.marketingPath}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.deleteFromApiGateWay(options);
  }
  deleteGiftCategory(id: any) {
    const url = `${this.marketingPath}/${id}/Category`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.deleteFromApiGateWay(options);
  }

  getReceiver(data: any) {
    const url = `${this.marketingPath}/ReceiverList`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }
}
