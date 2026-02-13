/* eslint-disable @typescript-eslint/no-explicit-any */
import { Injectable } from '@angular/core';
import { HttpWrapperService, IHttpRequestOptions } from '../http-wrapper.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  public orderPath = 'o/Order';
  public orderBaseUrl = "o/Order";
  public orderBaseUrlPublic = "op/Order";
  private genieBaseUrl = "g/Genie";
  public scheduleEndPoint = "g/Schedule";
  private cartPublicApiPath = 'op/Cart';
  public orderOpenBaseUrl = "op/Order";

  constructor(
    private httpWrapper: HttpWrapperService
  ) { }

  getAllOrder(data: any): Observable<any> {
    const url = this.orderPath + "/List/Customer";
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.postFromApiGateWay(options);
  }
  comboView(data: any): Observable<any> {
    const url = 'gp/Combo/Comboview';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.postFromApiGateWay(options);
  }
  updateCurrentLocation(data: any): Observable<any> {
    const url = "op/MobileAppOrder/updatetripLocation";
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.postFromApiGateWay(options);
  }

  getDishView(data: any) {
    const url = `${this.genieBaseUrl}/GenieMoreDish`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.postFromApiGateWay(options);
  }

  getGenieAvailableDate(data: any) {
    const url = `gp/Schedule/${undefined}/checkout/dates`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.postFromApiGateWay(options);
  }

  getGenieTimeSlotByDate(data: any) {
    const url = `gp/Schedule/Checkout/timeSlot`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.postFromApiGateWay(options);
  }

  addUserAddress(data: any) {
    const url = "up/User/Address";
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.postFromApiGateWay(options);
  }

  getUserAddress(userId: any) {
    const url = "up/User/UserAddress/" + userId;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper.getFromApiGateWay(options)
  }

  getTripSource(orderId: any) {
    const url = "op/MobileAppOrder/getTripSource/" + orderId;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper.getFromApiGateWay(options)
  }

  validateTimeSlot(data: any) {
    const url = `${this.scheduleEndPoint}/Validate`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.postFromApiGateWay(options)
  }

  rescheduleOrder(data: any) {
    const url = `${this.orderPath}/Reschedule`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.putFromApiGateWay(options);
  }

  getOrderDetail(id: any) {
    const url = `${this.orderBaseUrl}/${id}/Thankyou`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper.getFromApiGateWay(options)
  }

  getOrderDetailPublic(id: any) {
    const url = `${this.orderBaseUrlPublic}/${id}/Thankyou`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper.getFromApiGateWay(options)
  }

  GetPortionPrice(id: any, size: number, dishId: any) {
    const url = `${this.orderBaseUrl}/${id}/portion/${size}/dish/${dishId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper.getFromApiGateWay(options)
  }

  validateGiftCertificate(data: any) {
    const url = `m/GiftCertificate/${data}/Validate`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper.getFromApiGateWay(options);
  }

  validateCouponCode(data: any) {
    const url = `m/Coupon/validate`;
    const options: IHttpRequestOptions = { url: url };
    options.body = data;
    options.disableNotification = true;
    return this.httpWrapper.postFromApiGateWay(options);
  }

  GetReferralStats() {
    const url = `r/Referral/Stats`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper.getFromApiGateWay(options);
  }

  ReOrder(data: any): Observable<any> {
    const url = `${this.orderPath}/reorder`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.postFromApiGateWay(options);
  }

  GetOrderDetail(orderId: any): Observable<any> {
    const url = `${this.orderPath}/detail/${orderId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper.getFromApiGateWay(options)
  }


  GetMinimumOrderValue(genieId: any): Observable<any> {
    const url = `${this.genieBaseUrl}/minimumorder/${genieId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper.getFromApiGateWay(options)
  }

  GetAllOrderedGenie(): Observable<any> {
    const url = `${this.orderBaseUrl}/GenieFilter`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper.getFromApiGateWay(options)
  }

  UpdateOrder(model: any): Observable<any> {
    const url = `${this.orderPath}/update`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = model;
    return this.httpWrapper.postFromApiGateWay(options)
  }

  GetComboPortionPrice(id: any, portion: number) {
    const url = `${this.orderBaseUrl}/orderComboItem/${id}/portionSize/${portion}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper.getFromApiGateWay(options)
  }

  getServiceStyle(genieId: any) {
    const url = `${this.genieBaseUrl}/GetServiceStyle/${genieId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper.getFromApiGateWay(options);
  }

  getTipConfiguration(): Observable<any> {
    const url = `${this.orderOpenBaseUrl}/tipListing`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper.getFromApiGateWay(options)
  }

  addOrderTip(data: any): Observable<any> {
    const url = `${this.orderBaseUrl}/addtip`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.postFromApiGateWay(options);
  }

  updateOrderTip(data: any): Observable<any> {
    const url = `${this.orderBaseUrl}/orderTip`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.putFromApiGateWay(options);
  }

  deleteTip(orderTipId: any): Observable<any> {
    const url = `${this.orderBaseUrl}/DeleteTip/${orderTipId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper.deleteFromApiGateWay(options)
  }

  cancelOrderTip(orderId: any): Observable<any> {
    const url = `${this.orderBaseUrl}/orderTip/${orderId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper.deleteFromApiGateWay(options)
  }

  cancelOrder(orderId: any, customerId: any): Observable<any> {
    const url = "op/Order/cancel/" + orderId + "/customer/" + customerId;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper.putFromApiGateWay(options)
  }

  updateOrderServiceAndDietary(data: any) {
    const url = `${this.orderPath}/service/style`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.putFromApiGateWay(options);
  }

  getModifyOrderPaymentCalculation(data: any): Observable<any> {
    const url = `${this.orderBaseUrl}/payment/calculations`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.postFromApiGateWay(options);
  }

  updateOrderItems(data: any): Observable<any> {
    const url = `${this.orderBaseUrl}/items`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.putFromApiGateWay(options);
  }

  downloadGiftCertificate(giftId: any) {
    const url = `${this.orderOpenBaseUrl}/giftCardDownload/${giftId}`;
    const options: IHttpRequestOptions = { url: url, responseType: 'arraybuffer' };
    options.disableNotification = true;
    return this.httpWrapper.getpdf(options)
  }

  downloadOrderInvoice(orderId: any) {
    const url = `${this.orderOpenBaseUrl}/invoice/download/${orderId}`;
    const options: IHttpRequestOptions = { url: url, responseType: 'arraybuffer' };
    options.disableNotification = true;
    return this.httpWrapper.getpdf(options)
  }
  
}
