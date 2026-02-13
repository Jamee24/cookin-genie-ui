/* eslint-disable @typescript-eslint/no-explicit-any */
import { Injectable } from "@angular/core";
import { HttpWrapperService, IHttpRequestOptions } from "../http-wrapper.service";
import { Observable, Subject } from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class CustomerAddressService {

  private userApiBaseUrl = 'u/User';
  private customerApiBaseUrl = 'u/Customer';
  private customerPrivateApiBaseUrl = 'up/Customer';
  private triggerAddresSubmit$ = new Subject<boolean>();

  constructor(
    private httpWrapper: HttpWrapperService,
  ) { }

  public setSubmitTrigger(data: boolean): void {
    this.triggerAddresSubmit$.next(data);
  }
  public getSubmitTriggered(): Observable<boolean> {
    return this.triggerAddresSubmit$.asObservable();
  }

  AddCustomerAddress(data: any) {
    const url = `${this.userApiBaseUrl}/MyProfile/AddAddress&Kitchen`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.postFromApiGateWay(options);
  }

  uploadProfileImage(data: any) {
    const url = `${this.userApiBaseUrl}/UploadProfilePic`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.postFromApiGateWay(options);
  }
  SetAddressPrimary(addressId: any) {
    const url = `${this.userApiBaseUrl}/SetPrimaryAddress/${addressId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper.putFromApiGateWay(options)
  }

  GetCustomerAddressByUserId(userId: any) {
    const url = `${this.userApiBaseUrl}/MyProfile/Address&Kitchen`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper.getFromApiGateWay(options);
  }

  GetCustomerAddress() {
    const url = `${this.userApiBaseUrl}/MyProfile/Address&Kitchen`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper.getFromApiGateWay(options);
  }

  GetAddressDetailById(addressId: any) {
    const url = `${this.userApiBaseUrl}/OrderAddress/${addressId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper.getFromApiGateWay(options);
  }

  removeAddress(AddressId: any) {
    const url = `${this.userApiBaseUrl}/MyProfile/RemoveAddress&Kitchen`;
    const options: IHttpRequestOptions = { url: url };
    options.body = AddressId;
    options.disableNotification = true;
    return this.httpWrapper.putFromApiGateWay(options);
  }

  removeKitchenImage(kitchenId: any) {
    const url = `${this.userApiBaseUrl}/kitchenImage/${kitchenId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper.deleteFromApiGateWay(options);
  }

  GetUserAddressById(userId: any) {
    const url = "up/User/UserAddress/" + userId;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper.getFromApiGateWay(options)
  }

  GetCustomerAddressByAddressId(addressId: any) {
    const url = `${this.customerApiBaseUrl}/CustomerAddress/${addressId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper.getFromApiGateWay(options);
  }

  GetkitchenInformation(): Observable<any> {
    const url = `${this.customerPrivateApiBaseUrl}/kitchen/information`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper.getFromApiGateWay(options)
  }
}
