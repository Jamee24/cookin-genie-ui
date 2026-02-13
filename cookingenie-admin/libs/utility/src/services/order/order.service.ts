/* eslint-disable @typescript-eslint/no-explicit-any */
import { Injectable } from '@angular/core';
import {
  HttpWrapperService,
  IHttpRequestOptions,
} from '../http-wrapper.service';
import { Observable, BehaviorSubject } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class OrderService {
  private genieMicroServicePublicEndPoint = 'gp/Genie';
  private orderBaseUrl = 'o/Order';
  private orderListBS = new BehaviorSubject<any>(null);
  orderListViewData = this.orderListBS.asObservable();

  constructor(private _httpWrapper: HttpWrapperService) {}

  updateDietaryInstruction(data: any): Observable<any> {
    const url = `${this.orderBaseUrl}/dietary-instruction`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.putFromApiGateWay(options);
  }
  post(data: any): Observable<any> {
    const url = 'order/orderList';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.post(options);
  }

  generateOrderCsvReport(data: any): Observable<any> {
    const url = `${this.orderBaseUrl}/report/OrderDetail`;
    const options: IHttpRequestOptions = {
      url: url,
      responseType: 'arraybuffer',
    };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }
  setOrderList(data: any) {
    this.post(data).subscribe((result) => {
      this.orderListBS.next(result.data);
    });
  }
  get(genieId: any): Observable<any> {
    const url = 'order/genie/' + genieId;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.get(options);
  }
  orderView(data: any): Observable<any> {
    const url = 'order/Orderview';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.post(options);
  }

  uploadOrderImage(data: any, orderId: any): Observable<any> {
    const url = `${this.orderBaseUrl}/${orderId}/uploadCookedImage`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  getOderImage(orderId: any): Observable<any> {
    const url = `${this.orderBaseUrl}/${orderId}/CookedImage`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  updateInstruction(basketDetail: any): Observable<any> {
    const url =
      'order/basketDetail/' +
      basketDetail.id +
      '/instruction/' +
      basketDetail.instruction;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.put(options);
  }

  RemoveOrderImage(id: any): Observable<any> {
    const url = `${this.orderBaseUrl}/${id}/CookedImage`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.deleteFromApiGateWay(options);
  }

  getAllOrders(data: any): Observable<any> {
    const url = `${this.orderBaseUrl}/admin/orders`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  getOrderList(data: any): Observable<any> {
    const url = `${this.orderBaseUrl}/list/Admin/OrderDetail`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  getOrderDetailByOrderId(orderId: string): Observable<any> {
    const url = `${this.orderBaseUrl}/list/Admin/${orderId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  getOrderView(id: any): Observable<any> {
    const url = `${this.orderBaseUrl}/${id}/Thankyou`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  cancelOrder(orderId:any, customerId:any): Observable<any> {
    const url = `${this.orderBaseUrl}/cancel/${orderId}/customer/${customerId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.putFromApiGateWay(options);
  }

  updateAddressInstruction(data: any): Observable<any> {
    const url = `${this.orderBaseUrl}/address-instruction`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.putFromApiGateWay(options);
  }

  updateOrderItemInstruction(data: any): Observable<any> {
    const url = `${this.orderBaseUrl}/order-item/instruction`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.putFromApiGateWay(options);
  }

  RescheduleDate(genieId: any, orderNo:any): Observable<any> {
    const data = {
      GenieId: genieId,
      OrderNo: orderNo,
    };
    const url = `${this.genieMicroServicePublicEndPoint}/reschedule/avaliablity`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  rescheduleOrder(data: any): Observable<any> {
    const url = `${this.orderBaseUrl}/Reschedule`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.putFromApiGateWay(options);
  }

  getOrderDetailByOrderNumber(orderNumber: any): Observable<any> {
    const url = `${this.orderBaseUrl}/${orderNumber}/ReferralOrder`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  swapGenie(data: any): Observable<any> {
    const url = `${this.orderBaseUrl}/swapGenie/order`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }
}
