import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import {
  HttpWrapperService,
  IHttpRequestOptions,
} from '../http-wrapper.service';

@Injectable({
  providedIn: 'root'
})
export class AdminAuthService {

  public redirectUrl = '';

  constructor(
    private _httpWrapper: HttpWrapperService,
    private http: HttpClient
  ) {}

  authenticate(data: any): Observable<any> {
    const url = 'auth/validate';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.post(options);
  }
  postAuth(url: string, body: any) {
    return this.http.post<any>(url, body, {});
  }
  identity(data: any): Observable<any> {
    const url = 'u/User/identity';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }
  logout(data: any): Observable<any> {
    const url = 'auth/logout';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.post(options);
  }

}
