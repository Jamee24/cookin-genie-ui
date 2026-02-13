import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import {
  HttpWrapperService,
  IHttpRequestOptions,
} from '@cookingenie/utility';

@Injectable({
  providedIn: 'root',
})
export class TipForGenieService {
  constructor(private _httpWrapper: HttpWrapperService) {}
  private disbursementBaseUrl = 'disbursement/Disbursement';
  private orderBaseUrl = 'o/Order';
  GetTipListing(data: any): Observable<any> {
    let url = `${this.orderBaseUrl}/tipListing`;
    let options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.getFromApiGateWay(options);
  }
  getOrderTipDisbursementListing(data: any): Observable<any> {
    let url = `${this.orderBaseUrl}/OrderTipList`;
    let options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  UpdateTipListing(data: any): Observable<any> {
    let url = `${this.orderBaseUrl}/UpdateTipPrice`;
    let options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }
}
