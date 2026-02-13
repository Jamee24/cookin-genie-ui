import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import {
  HttpWrapperService,
  IHttpRequestOptions,
} from '@cookingenie/utility';

@Injectable({
  providedIn: 'root',
})
export class ManageSubAdminService {
  private userBaseUrl = 'u/user';

  constructor(private _httpWrapper: HttpWrapperService) {}

  getApplicationFeatureDropdownList(): Observable<any> {
    let url = `${this.userBaseUrl}/ApplicationFeatureDropDownList`;
    let options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  saveSubAdmin(data: any): Observable<any> {
    //let url = `${this.userBaseUrl}`;
    //let options: IHttpRequestOptions = { url: url };
    //options.disableNotification = true;
    //options.body = data;
    //return this._httpWrapper.postFromApiGateWay(options);
    let url = 'ip/Account';
    let options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  getSubAdminList(data: any): Observable<any> {
    let url = `${this.userBaseUrl}/SubAdminList`;
    let options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }
}
