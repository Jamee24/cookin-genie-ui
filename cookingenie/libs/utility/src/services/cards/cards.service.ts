import { Injectable } from '@angular/core';
import { HttpWrapperService, IHttpRequestOptions } from '../http-wrapper.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CardsService {

  constructor(
    private httpWrapper: HttpWrapperService,
  ) { }
  private userApiBaseUrl = 'u/User';
  private customerApiBaseUrl = 'u/Customer';
  private orderApiBaseUrl = 'o/Order';

  addCreditCard(data: any): Observable<any> {
    const url = `${this.userApiBaseUrl}/AddCreditCard`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.postFromApiGateWay(options);
  }

  updateCreditCard(data: any): Observable<any> {
    const url = `${this.userApiBaseUrl}/UpdateCreditCard`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.postFromApiGateWay(options);
  }
  deleteCreditcard(data: any): Observable<any> {
    const url = `${this.userApiBaseUrl}/Card`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.deleteFromApiGateWay(options);
  }
  getCreditCardList(userId: any): Observable<any> {
    const url = `${this.userApiBaseUrl}/CreditCard/${userId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper.getFromApiGateWay(options)
  }

  getWalconstStatus(): Observable<any> {
    const url = `r/Referral/Stats`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper.getFromApiGateWay(options)
  }

  getIsCardExpired(data: any): Observable<any> {
    const url = `${this.orderApiBaseUrl}/card/expiry`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.postFromApiGateWay(options);
  }
}
