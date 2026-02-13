import { Injectable } from '@angular/core';
import {
  HttpWrapperService,
  IHttpRequestOptions,
} from '../http-wrapper.service';
import { Observable, BehaviorSubject } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class CartService {
  private cartBaseUrl = 'o/Cart';

  constructor(private _httpWrapper: HttpWrapperService) {}

  post(data: any): Observable<any> {
    const url = 'cart/cartList';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.post(options);
  }

  getMarketChannel(): Observable<any> {
    const url = 'cart/MarketChannel';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.get(options);
  }

  // NEW MICROSERVICE API CALL FUNCTIONS
  GetCartList(data: any): Observable<any> {
    const url = `${this.cartBaseUrl}/CartList`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }
}
