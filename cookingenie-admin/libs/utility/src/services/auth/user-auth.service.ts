import { Injectable } from '@angular/core';
import {
  HttpWrapperService,
  IHttpRequestOptions,
} from '../http-wrapper.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserAuthService {
  constructor(private _httpWrapper: HttpWrapperService) {}

  uniqueMobileNumber(mobile: any) {
    const url = 'user/PersonPhoneExists/' + mobile;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.get(options);
  }

  uniqueEmail(email: any) {
    const url = 'user/PersonEmailExists/' + email;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.get(options);
  }

  logout(): Observable<any> {
    const url = 'i/UserLogin/Logout';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  getTimeSlotsByDate(data: any): Observable<any> {
    const url = 'genie/date/timeslot';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.post(options);
  }
}
