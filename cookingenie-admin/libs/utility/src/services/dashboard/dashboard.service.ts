/* eslint-disable @typescript-eslint/no-explicit-any */
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import {
  HttpWrapperService,
  IHttpRequestOptions,
} from '../http-wrapper.service';
@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  constructor(private _httpWrapper: HttpWrapperService) {}
  private genieBaseUrl = 'g/genie';
  private marketingBaseUrl = 'm/GiftCertificate';
  private orderBaseUrl = 'o/Order';
  private cartBaseUrl = 'o/Cart';

  dashBoardView(data: any): Observable<any> {
    const url = `${this.cartBaseUrl}/DashBoardOrderStats`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  getFlyerList(data: any): Observable<any> {
    const url = `${this.marketingBaseUrl}/DashBoardFyler`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }
  getglobalminimumordervalue(): Observable<any> {
    const url = `${this.genieBaseUrl}/globalminimumordervalue`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }
  updateglobalminimumordervalue(amount: any): Observable<any> {
    const url = `${this.genieBaseUrl}/globalminimumordervalue/${amount}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.putFromApiGateWay(options);
  }

  getglobalmaxCategoryValue(): Observable<any> {
    const url = `${this.genieBaseUrl}/globalSetting`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  updateglobalmaxCategoryValue(data: any): Observable<any> {
    const url = `${this.genieBaseUrl}/updateGlobalSetting`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.putFromApiGateWay(options);
  }

  //UpdateTipListing(data: any): Observable<any> {
  //  let url = `${this.orderBaseUrl}/UpdateTipPrice`;
  //  let options: IHttpRequestOptions = { url: url };
  //  options.disableNotification = true;
  //  options.body = data;
  //  return this._httpWrapper.postFromApiGateWay(options)
  //}
}
