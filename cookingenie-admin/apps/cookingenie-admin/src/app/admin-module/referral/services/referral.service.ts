import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import {
  HttpWrapperService,
  IHttpRequestOptions,
} from '@cookingenie/utility';

@Injectable({
  providedIn: 'root',
})
export class ReferralService {
  private endPoint = 'r/Referral';

  constructor(private httpWrapperService: HttpWrapperService) {}

  GetReferralList(data: any): Observable<any> {
    let url = `${this.endPoint}/ReferralList`;
    let options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapperService.postFromApiGateWay(options);
  }

  GetReferralLedger(data: any): Observable<any> {
    let url = `${this.endPoint}/Ledger`;
    let options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapperService.postFromApiGateWay(options);
  }

  GetReferralEarning(data: any): Observable<any> {
    let url = `${this.endPoint}/Earning`;
    let options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapperService.postFromApiGateWay(options);
  }

  GetReferralEarningAnonymous(data: any): Observable<any> {
    let url = `${this.endPoint}/Anonymous/Earning`;
    let options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapperService.postFromApiGateWay(options);
  }
}
