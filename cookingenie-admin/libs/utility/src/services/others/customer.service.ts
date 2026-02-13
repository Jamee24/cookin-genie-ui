/* eslint-disable @typescript-eslint/no-explicit-any */
import { Injectable } from '@angular/core';
import {
  HttpWrapperService,
  IHttpRequestOptions,
} from '../http-wrapper.service';
import { Observable, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CustomerService {
  public customerListSubject = new Subject<any>();
  customerListObservable = this.customerListSubject.asObservable();

  public customerProfileSubject = new Subject<any>();
  customerProfileObservable = this.customerProfileSubject.asObservable();

  constructor(private _httpWrapper: HttpWrapperService) {}

  private customerBaseApiPath = 'u/Customer';
  private userBaseApiPath = 'u/User';
  private customerPrivateBaseApiUrl = 'up/Customer';

  generateCustomerCsvReport(data: any): Observable<any> {
    const url = 'customer/CustomerCSVReport';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.post(options);
  }

  setCustomerList(data: any) {
    this.List(data).subscribe((result) => {
      this.customerListSubject.next(result);
    });
  }
  setcustomerProfileHeader(id: any) {
    this.get(id).subscribe((result) => {
      this.customerProfileSubject.next(result.data);
    });
  }
  get(id: any): Observable<any> {
    const url = 'customer/' + id;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.get(options);
  }

  getCustomerAddress(id: any) {
    const url = 'customer/Address/' + id;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.get(options);
  }

  updatecustomer(data: any): Observable<any> {
    const url = 'customer/edit';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.post(options);
  }

  getCustomers(data: any) {
    const url = 'up/Customer/list/details';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  List(data: any): Observable<any> {
    const url = `${this.customerBaseApiPath}/List`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  registerNewUser(data: any): Observable<any> {
    const url = 'ip/Account';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }
  addUserAddress(data: any): Observable<any> {
    const url = `${this.userBaseApiPath}/Address`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }
  updateInstruction(data: any): Observable<any> {
    const url = `${this.userBaseApiPath}/AddressInstruction`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.putFromApiGateWay(options);
  }

  updateCustomerInfo(data: any): Observable<any> {
    const url = `${this.customerBaseApiPath}/edit`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  getCustomer(id: any): Observable<any> {
    const url = `${this.userBaseApiPath}/Profile/${id}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  kitchenImage(data: any): Observable<any> {
    const url = `${this.userBaseApiPath}/UploadKitchenImage`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  getKichenImage(id: any): Observable<any> {
    const url = `${this.userBaseApiPath}/kitchenImage/${id}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  getKitchenInformation():Observable<any>{
    const url = `${this.customerPrivateBaseApiUrl}/kitchen/information`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options)
  }

  getUserKichenImage(id: any): Observable<any> {
    const url = `${this.userBaseApiPath}/UserkitchenImage/${id}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  RemoveKitchenImage(id: any): Observable<any> {
    const url = `${this.userBaseApiPath}/kitchenImage/${id}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.deleteFromApiGateWay(options);
  }

  getUserAddressById(id: any): Observable<any> {
    const url = `${this.userBaseApiPath}/UserAddress/${id}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  changePasswordForCustomerByAdmin(customerId: any): Observable<any> {
    const url = 'i/Account/ChangePasswordByAdmin/' + customerId;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.putFromApiGateWay(options);
  }

  customSMSToCustomer(data: any): Observable<any> {
    const url = `${this.customerBaseApiPath}/CustomSMS`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  getDietaryRestriction(userId: any): Observable<any> {
    const url = 'u/customer/getDietary/' + userId;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }
  updateDietary(data: any) {
    const endPoint = 'u/customer/UpdateDietaryRestriction';
    const options: IHttpRequestOptions = { url: endPoint };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  GetKitchenAccessories(addressId: any): Observable<any> {
    const url = `up/Kitchen/accessories/${addressId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }
}
