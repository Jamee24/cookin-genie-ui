import { Injectable } from '@angular/core';
import {
  HttpWrapperService,
  IHttpRequestOptions,
} from '../http-wrapper.service';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PaymentService {
  constructor(private _httpWrapper: HttpWrapperService) {}
  addCard(data: any): Observable<any> {
    const url = 'payment/addCard';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.post(options);
  }
  getCards() {
    const url = 'payment/cardList';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.get(options);
  }

  getMonths() {
    const url = 'Dropdown/AllMonth';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.get(options);
  }

  getYears() {
    const url = 'Dropdown/NextFiveYears';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.get(options);
  }

  sendNotification(orderId: string) {
    const url = 'payment/orderNotification/' + orderId;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.get(options);
  }

  deletecard(data: any) {
    const url = 'payment/deletecard';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.put(options);
  }

  makePayment(data: any): Observable<any> {
    const url = 'payment/makePayment';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.post(options);
  }

  getPaymentDetail(id: any) {
    const url = 'payment/detailView/' + id;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.get(options);
  }

  validateGuId(id: any) {
    const url = 'payment/validateGuId/' + id;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.get(options);
  }

  orderView(id: any, value: any) {
    const url = 'payment/orderView/' + id + '/showcardDetail/' + value;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.get(options);
  }

  updateBasketInstruction(data: any): Observable<any> {
    const url = 'basket/updateInstruction';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.put(options);
  }

  updateInstructionFromCart(data: any): Observable<any> {
    const url = 'basket/UpdateBasketInstructions';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.put(options);
  }

  updateOrders(data: any): Observable<any> {
    const url = 'order/updateOrders';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.put(options);
  }
  OrderDetailView: BehaviorSubject<any> = new BehaviorSubject<any>(null);
  OrderDetailViewObserv = this.OrderDetailView.asObservable();

  GetOrderDetailView(orderId: string) {
    this.getPaymentDetail(orderId).subscribe((result) => {
      if (result) {
        this.OrderDetailView.next(result);
      }
    });
  }
}
