/* eslint-disable @typescript-eslint/no-explicit-any */
import { Injectable } from '@angular/core';
import {
  HttpWrapperService,
  IHttpRequestOptions,
} from '../http-wrapper.service';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class ManageOrderService {
  private referralurl = 'r/Referral';
  private orderurl = 'o/Order';
  private userApiBaseUrl = 'u/User';
  private userPublicBaseUrl = 'up/User';

  private customerBaseUrl = 'u/customer';
  public genieBaseUrl = 'g/Genie';
  public genieDishBaseUrl = 'g/Dish';
  public genieDishesPublicBaseUrl = 'gp/GenieDishes';
  public genieComboBaseUrl = 'g/Combo';
  private paymentBaseUrl = 'p/Payment';
  public scheduleEndPoint = 'g/Schedule';

  constructor(private _httpWrapper: HttpWrapperService) {}
  getCards(userId: any) {
    const url = `${this.userApiBaseUrl}/CreditCard/${userId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }
  RescheduleDate(genieId: any, orderNo: any): Observable<any> {
    const data = {
      GenieId: genieId,
      OrderNo: orderNo,
    };
    const url = `${this.genieBaseUrl}/reschedule/avaliablity`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }
  getDishView(data: any): Observable<any> {
    const url = `${this.genieBaseUrl}/GenieMoreDish`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  getPortionFromTime(data: any): Observable<any> {
    const url = `${this.scheduleEndPoint}/admin/portion/from-time`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  getGenieDishList(genieId: any): Observable<any> {
    const url = `${this.genieDishBaseUrl}/order/admin/dishes/${genieId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  addCard(data: any): Observable<any> {
    const url = `${this.userApiBaseUrl}/AddCreditCard`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  comboView(data: any): Observable<any> {
    const url = 'gp/Combo/Comboview';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  getCustomerWalletAmount(userId: any): Observable<any> {
    const url = `${this.referralurl}/${userId}/CGWallet`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }
  getGenieCombo(genieId: any): Observable<any> {
    const url = `${this.genieComboBaseUrl}/list/${genieId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }
  getUserAddress(userId: any): Observable<any> {
    const url = `${this.userApiBaseUrl}/UserAddress/${userId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }
  validateCoverageArea(genieId: any, zipCode: any): Observable<any> {
    const url = `${this.genieBaseUrl}/${genieId}/Validate/${zipCode}/CoverageArea`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }
  addUserAddress(data: any): Observable<any> {
    const url = `${this.userApiBaseUrl}/Address`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }
  UpdateOrder(model: any): Observable<any> {
    const url = `${this.orderurl}/update`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = model;
    return this._httpWrapper.postFromApiGateWay(options);
  }
  GetPortionPrice(id: any, size: number, dishId: any): Observable<any> {
    const url = `${this.orderurl}/${id}/portion/${size}/dish/${dishId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }
  GetOrderDetail(orderId: any): Observable<any> {
    const url = `${this.orderurl}/detail/${orderId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  GetReferralStats(userId: any): Observable<any> {
    const url = `${this.referralurl}/${userId}/Stats`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }
  createOrder(data: any): Observable<any> {
    const url = `${this.orderurl}/admin/order`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }
  orderPaymentCalculation(data: any): Observable<any> {
    const url = `op/Cart/admin/payment/calculations`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }
  validateCouponCode(data: any): Observable<any> {
    const url = `m/Coupon/validate`;
    const options: IHttpRequestOptions = { url: url };
    options.body = data;
    options.disableNotification = true;
    return this._httpWrapper.postFromApiGateWay(options);
  }
  validateGiftCertificate(data: any): Observable<any> {
    const url = `m/GiftCertificate/${data}/Validate`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  GetMinimumOrderValue(genieId: any): Observable<any> {
    const url = `${this.genieBaseUrl}/minimumorder/${genieId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  searchCustomers(data: any): Observable<any> {
    const url = `${this.customerBaseUrl}/CustomerDropDownList/` + data;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  getCustomerProfile(customerId: any) {
    const url = `${this.userApiBaseUrl}/Profile/` + customerId;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }
  getCustomerAddress(customerId: any) {
    const url = `${this.userApiBaseUrl}/UserAddress/` + customerId;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }
  getCustomerCard(customerId: any) {
    const url = `${this.userApiBaseUrl}/CreditCard/` + customerId;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }
  getCustomerCardPublicApi(customerId: any) {
    const url = `${this.userPublicBaseUrl}/CreditCard/` + customerId;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  getGenieList(param: any) {
    const url = `${this.genieBaseUrl}/GenieSearch`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = param;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  cookingDateNew(data: any): Observable<any> {
    const url = `${this.scheduleEndPoint}/admin/dates`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }
  validateTimeSlot(data: any): Observable<any> {
    const url = `${this.scheduleEndPoint}/admin/validate`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  getScheduleTimeSlot(data: any): Observable<any> {
    const url = `${this.scheduleEndPoint}/admin/timeSlot`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  getPortionDuration(portionSize: any, itemType: any): Observable<any> {
    const url = `${this.scheduleEndPoint}/portion/timeduration/${portionSize}/${itemType}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  getAdminPortionDuration(data: any): Observable<any> {
    const url = `${this.scheduleEndPoint}/admin/portion/timeduration`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  getAvaliablity(genieId: string) {
    const url = `${this.genieBaseUrl}/` + genieId + '/checkout/avaliablity';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  getMenuItemList(genieId: string) {
    const url = `${this.genieBaseUrl}/menuItem/` + genieId;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  PaymentReceive(data: any): Observable<any> {
    const url = `${this.paymentBaseUrl}/${data.orderId}/receive`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  GetComboPortionPrice(id: any, portion: number) {
    const url = `${this.orderurl}/orderComboItem/${id}/portionSize/${portion}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  getTipConfiguration(): Observable<any> {
    const url = `${this.orderurl}/tipListing`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  cancelOrderTip(orderId: any): Observable<any> {
    const url = `${this.orderurl}/orderTip/${orderId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.deleteFromApiGateWay(options);
  }
  addOrderTip(data: any): Observable<any> {
    const url = `${this.orderurl}/addtip`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }
  editOrderTip(data: any): Observable<any> {
    const url = `${this.orderurl}/orderTip`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.putFromApiGateWay(options);
  }

  getDietaryInstriction(userId: any) {
    const url = `${this.customerBaseUrl}/getDietary/${userId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }
  setDietaryForUser(item: any, userId: any) {
    const url = `${this.customerBaseUrl}/setUserDietary/${userId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = item;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  getServiceStyle(genieId: any) {
    const url = `${this.genieBaseUrl}/GetServiceStyle/${genieId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  getChefSpecialByGenieId(data: any) {
    const url = `${this.genieDishesPublicBaseUrl}/modify/chefspecials`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  getDishesByGenieId(data: any) {
    const url = `${this.genieDishesPublicBaseUrl}/modify/alacarte`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  getAllMealPrepByGenieId(data: any) {
    const url = `${this.genieDishesPublicBaseUrl}/modify/mealprep`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  getIsCardExpired(data: any): Observable<any> {
    const url = `${this.orderurl}/card/expiry`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

}
