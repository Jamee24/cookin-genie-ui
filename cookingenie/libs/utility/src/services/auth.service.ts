/* eslint-disable @typescript-eslint/no-explicit-any */
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../environments/environment';
import { BehaviorSubject, Observable, Subject } from 'rxjs';
import { HttpWrapperService, IHttpRequestOptions } from './http-wrapper.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private cartPrivateApiPath = 'o/Cart';
  public redirectUrl: string | undefined;
  public loginervicePath = 'i/UserLogin';
  private sharedUserName$ = new BehaviorSubject<any>(null);

  constructor(
    private httpWrapper: HttpWrapperService,
    private http: HttpClient
  ) { }

  public setUserName(data: any): void {
    this.sharedUserName$.next(data);
  }
  public getUserName(): Observable<any> {
    return this.sharedUserName$.asObservable();
  }

  authrization(url: any, body: any) {
    const headers = new HttpHeaders({
      'Content-Type':  'application/x-www-form-urlencoded'
    })
    const options = {headers: headers}
    return this.http.post<any>(url, body, options)
  }

  identity(data: any) {
    const url = "u/User/identity";
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.postFromApiGateWay(options)
  }

  forgetPassword(data: any): Observable<any> {
    const url = "ip/Account/ForgetPassword";
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.postFromApiGateWay(options);
  }

  changePassword(data: any): Observable<any> {
    const url = "ip/Account/ChangePassword";
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.putFromApiGateWay(options);
  }

  validateforgetPasswordToken(data: any): Observable<any> {
    const url = "ip/Account/ValidateChangePasswordToken";
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.postFromApiGateWay(options);
  }

  CheckVOIPNumber(number: any): Observable<any> {
    const url = 'np/Notification/validatePhone/' + number;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper.getFromApiGateWay(options)
  }

  phoneExists(data:any) {
    const url = "ip/Account/UniquePhoneNumber";
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.postFromApiGateWay(options);
  }

  emailExists(data: any) {
    const url = "ip/Account/UniqueEmail";
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.postFromApiGateWay(options);
  }

  validateReferralCode(data:any) {
    const url = `rp/Referral/Validate`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.postFromApiGateWay(options);
  }

  generateConfirmationCode(data:any) {
    const url = "ip/Account/GenerateCode";
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.postFromApiGateWay(options);
  }

  updateCustomerInfo(data:any): Observable<any> {
    const url = `${this.cartPrivateApiPath}/updateCustomerDetail`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.putFromApiGateWay(options);
  }

  getCartDetailByUser(): Observable<any> {
    const url = `${this.cartPrivateApiPath}/User`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper.getFromApiGateWay(options);
  }

  validateConfirmationCode(data:any) {
    const url = "ip/Account/ValidateConfirmationCode";
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.postFromApiGateWay(options);
  }

  registerNewUser(data:any){
    const url = "ip/Account";
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.postFromApiGateWay(options);
  }

  postAuth(url: any, body: any) {
    return this.http.post<any>(url, body, {})
  }

  login(data: any): Observable<any> {
    const url = "ip/Account/login";
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.postFromApiGateWay(options);
  }

  saveSignalRConnectionId(data: any): Observable<any> {
    const url = `${this.loginervicePath}/save/signalr/connection`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.postFromApiGateWay(options);
  }

  logout(): Observable<any> {
    const url = `${this.loginervicePath}/Logout`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper.getFromApiGateWay(options)
  }
}
