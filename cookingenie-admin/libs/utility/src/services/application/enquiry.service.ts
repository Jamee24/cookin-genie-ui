import { Injectable } from '@angular/core';
import {
  HttpWrapperService,
  IHttpRequestOptions,
} from '../http-wrapper.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class EnquiryService {

  private userSecureBaseUrl = 'u/User';

  constructor(private _httpWrapper: HttpWrapperService) {}

  Post(data: any): Observable<any> {
    const url = `${this.userSecureBaseUrl}/GetUserEnquiry`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }
}
