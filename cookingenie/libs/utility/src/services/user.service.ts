/* eslint-disable @typescript-eslint/no-explicit-any */
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { HttpWrapperService, IHttpRequestOptions } from "./http-wrapper.service";

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private userApiBaseUrl = 'u/User';
  private cartApiBaseUrl = 'o/Cart';
  private customerApiBaseUrl = 'u/Customer';

  constructor(
    private httpWrapper: HttpWrapperService
  ) { }

  getUserprofile(userId: any) {
    const url = `${this.userApiBaseUrl}/Profile/${userId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper.getFromApiGateWay(options);
  }

  getDietaryInstriction(userId: any) {
    const url = `${this.customerApiBaseUrl}/getDietary/${userId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper.getFromApiGateWay(options);
  }
  setDietaryForUser(item: any, userId: any) {
    const url = `${this.customerApiBaseUrl}/setUserDietary/${userId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = item;
    return this.httpWrapper.postFromApiGateWay(options);
  }

  setCartDietary(item: any, cartId: any) {
    const url = `${this.cartApiBaseUrl}/setCartDietary/${cartId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = item;
    return this.httpWrapper.postFromApiGateWay(options);
  }
  dietaryNotapplicateble(cartId: any) {
    const url = `${this.cartApiBaseUrl}/dietaryNotapplicateble/${cartId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper.getFromApiGateWay(options);
  }

  emailExists(data: any) {
    const url = "ip/Account/UniqueEmail";
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.postFromApiGateWay(options);
  }

  phoneExists(data: any) {
    const url = "ip/Account/UniquePhoneNumber";
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.postFromApiGateWay(options);
  }
  updateUserprofile(data: any) {
    const url = `${this.customerApiBaseUrl}/edit`;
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
  removeUserProfileImage() {
    const url = `${this.userApiBaseUrl}/ProfilePic`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper.deleteFromApiGateWay(options)
  }

  validateCurrentPassword(data: any) {
    const url = "i/Account/validatePassword";
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.postFromApiGateWay(options);
  }

  changePassword(data: any) {
    const url = "ip/Account/ChangePassword";
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.putFromApiGateWay(options);
  }

  CheckVOIPNumber(number: any): Observable<any> {
    const url = 'n/Notification/validatePhone/' + number;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper.getFromApiGateWay(options)
  }
}
