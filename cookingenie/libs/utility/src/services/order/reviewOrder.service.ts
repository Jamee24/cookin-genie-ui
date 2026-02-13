/* eslint-disable @typescript-eslint/no-explicit-any */
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { HttpWrapperService, IHttpRequestOptions } from '../http-wrapper.service';
import { PostOrderReview } from '../../interfaces/review.interface';
@Injectable({
  providedIn: 'root'
})
export class ReviewOrderService {

  constructor(
    private _httpWrapper: HttpWrapperService
  ) { }

  getReview(orderid: any): Observable<any> {
    const url = 'op/Review/' + orderid + '/CustomerOrderReview';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  postReview(data: any): Observable<any> {
    const url = 'op/Review/CustomerOrderReview';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  getOrderReview(orderid: string): Observable<any> {
    const url = 'o/Review/order/' + orderid;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  saveOrderReview(data: PostOrderReview): Observable<PostOrderReview> {
    const url = 'o/Review/order';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  savePlatformReview(data: PostOrderReview): Observable<PostOrderReview> {
    const url = 'o/Review/platform';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }
}
