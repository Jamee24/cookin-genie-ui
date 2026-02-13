import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {
  HttpWrapperService,
  IHttpRequestOptions,
} from '../http-wrapper.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class BasketDataService {
  constructor(
    private httpWrapper: HttpWrapperService,
    private http: HttpClient
  ) {}

  post(basketMenuItem: any) {
    const url = 'basket';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = basketMenuItem;
    return this.httpWrapper.post(options);
  }

  get(guid: string): Observable<any> {
    const url = 'Basket/guid/' + guid;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper.get(options);
  }
  GetBasketRescheduleView(data: any) {
    const url = 'basket/BasketRescheduleView/' + data;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.get(options);
  }

  CloneOrder(id: string): Observable<any> {
    const url = 'Basket/CloneOrder/' + id;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper.get(options);
  }

  basketExistsDetail(guid: string): Observable<any> {
    const url = 'Basket/basketExistsDetail/' + guid;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper.get(options);
  }

  UpdateIPAddress(data: any) {
    const url = 'Basket/updateipaddress';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.post(options);
  }

  deleteBasketMenuItem(id: any): Observable<any> {
    const url = 'basket/basketdetailId/' + id;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper.delete(options);
  }

  deleteBasket(id: any): Observable<any> {
    const url = 'Basket/DeleteCart/' + id;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper.delete(options);
  }

  deleteBasketByGuid(id: any): Observable<any> {
    const url = 'Basket/DeleteCartByGuid/' + id;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper.delete(options);
  }

  updateBasket(data: any): Observable<any> {
    const url = 'Basket';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.put(options);
  }

  updateBasketHeader(data: any): Observable<any> {
    const url = 'Basket/header';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.put(options);
  }

  UserInitializeCart(): Observable<any> {
    const model = {
      BrowerKey: localStorage.getItem('Guid'),
    };
    const url = 'Basket/initializeCart';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = model;
    return this.httpWrapper.post(options);
  }

  updateBasketHeaderInfo(data: any): Observable<any> {
    const url = 'basket/updatebasketHeaderInfo';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.put(options);
  }

  RescheduleBasketHeader(data: any): Observable<any> {
    const url = 'basket/rescheduleBasketHeaderInfo';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.put(options);
  }

  getIpClient() {
    return this.http.get(
      'https://cors-anywhere.herokuapp.com/http://api.ipify.org/?format=json'
    );
  }
}
