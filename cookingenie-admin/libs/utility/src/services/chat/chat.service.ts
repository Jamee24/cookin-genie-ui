/* eslint-disable @typescript-eslint/no-explicit-any */
import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import {
  HttpWrapperService,
  IHttpRequestOptions,
} from '../http-wrapper.service';

@Injectable({
  providedIn: 'root',
})
export class ChatService {
  private emitLastedMessage$ = new Subject<any>();

  constructor(private _httpWrapper: HttpWrapperService) {}

  public setLastEmittedMessage(data: any): void {
    this.emitLastedMessage$.next(data);
  }

  orderDetail(orderId: any): Observable<any> {
    const url = `o/Order/OrderDetailForChat/${orderId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  getChathistory(data: any): Observable<any> {
    const url = `n/Chat/OrderChatForAdmin`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  downloadMedia(data: any): Observable<any> {
    const url = `f/Media/get/file/stream`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    options.responseType = 'arraybuffer';
    return this._httpWrapper.postFromApiGateWay(options);
  }
}
