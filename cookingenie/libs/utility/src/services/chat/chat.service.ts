import { BehaviorSubject, Observable, Subject } from 'rxjs';
import { HttpWrapperService, IHttpRequestOptions } from '../http-wrapper.service';

import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ChatService {
  constructor(private _httpWrapper: HttpWrapperService) {}

  // getCustomerChatList(data: any): Observable<any> {
  //   const url = `n/Chat/get/customer/list`;
  //   const options: IHttpRequestOptions = { url: url };
  //   options.disableNotification = true;
  //   options.body = data;
  //   return this._httpwrapper.postFromApiGateWay(options);
  // }

  // genieProfileForChat(genieId: any): Observable<any> {

  //   const url = `g/Genie/GenieDetailForChat/${genieId}`;
  //   const options: IHttpRequestOptions = { url: url };
  //   options.disableNotification = true;
  //   return this._httpwrapper.getFromApiGateWay(options);
  // }

  // orderDetail(orderId: any): Observable<any> {
  //   const url = `o/Order/OrderDetailForChat/${orderId}`;
  //   const options: IHttpRequestOptions = { url: url };
  //   options.disableNotification = true;
  //   return this._httpwrapper.getFromApiGateWay(options);
  // }
  private sharedChatInfo$ = new BehaviorSubject<any>(null);
  private markChatReadSubject$ = new Subject<any>();
  private emitLastedMessage$ = new Subject<any>();


  public setChatInfo(data:any): void {
    this.sharedChatInfo$.next(data);
  }
  public getChatInfo(): Observable<any> {
    return this.sharedChatInfo$.asObservable();
  }

  public setMarkChatRead(data:any): void {
    this.markChatReadSubject$.next(data);
  }
  public getMarkChatRead(): Observable<any> {
    return this.markChatReadSubject$.asObservable();
  }

  public setLastEmittedMessage(data:any): void {
    this.emitLastedMessage$.next(data);
  }
  public getLastEmittedMessage(): Observable<any> {
    return this.emitLastedMessage$.asObservable();
  }

  getCustomerChatList(data: any): Observable<any> {
    const url = `n/Chat/get/customer/list`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  getGenieActivityStatus(data: any): Observable<any> {
    const url = 'i/UserLogin/GetUserActivityStatus';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  genieProfile(data: any): Observable<any> {
    const url = `gp/Genie/GenieProfile`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }
  genieProfileForChat(genieId: any): Observable<any> {

    const url = `g/Genie/GenieDetailForChat/${genieId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  orderDetail(orderId: any): Observable<any> {
    const url = `o/Order/OrderDetailForChat/${orderId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  getCustomerRecentChatList() {
    const url = `n/Chat/GetCustomerRecentChatList`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }
  getChathistory(data: any): Observable<any> {
    const url = `n/Chat/get/message/history`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }
  sendMessage(data: any): Observable<any> {
    const url = `n/Chat/SendMessage`;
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

  showchatlist = new Subject<any>();
}
