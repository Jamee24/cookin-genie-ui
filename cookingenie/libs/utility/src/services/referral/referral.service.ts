/* eslint-disable @typescript-eslint/no-explicit-any */
import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { HttpWrapperService, IHttpRequestOptions } from '../http-wrapper.service';
import { IReferModel, IReferralAmount, IReferralCode, IReferralResponse, IReferralStatus } from '../../interfaces/referral.interface';
import { ApiResponse } from '../../interfaces/api-response.type';

@Injectable({
  providedIn: 'root',
})
export class ReferralService {
  private endPoint = 'r/Referral';
  private endPointPublic = 'rp/Referral';

  constructor(private httpWrapperService: HttpWrapperService) {}

  PostReferralRequest(data: any): Observable<any> {
    const url = `${this.endPoint}/Request`; //use private end point
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapperService.postFromApiGateWay(options);
  }

  GetReferralRequests(data: any): Observable<any> {
    const url = `${this.endPoint}/RequestList`; //use private end point and add userId in controller to check api
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapperService.postFromApiGateWay(options);
  }

  GetReferralStats(): Observable<ApiResponse<IReferralStatus>> {
    const url = `${this.endPoint}/Stats`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapperService.getFromApiGateWay(options);
  }

  GetReferralStatsPublic(userId: any): Observable<any> {
    const url = `${this.endPoint}/${userId}/Stats`; //use private end point
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapperService.getFromApiGateWay(options);
  }

  getReferralAmount(): Observable<any> {
    const url = `${this.endPoint}/ReferralAmount`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapperService.getFromApiGateWay(options);
  }

  getReferralAmountPublic(): Observable<IReferralAmount> {
    const url = `${this.endPointPublic}/ReferralAmount`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapperService.getFromApiGateWay(options).pipe(
      map((response: ApiResponse<IReferralAmount>) => {
        return (
          response?.data
            ? response.data
            : { existingCustomer: 0, referralCustomer: 0 }
        ) as IReferralAmount;
      })
    );
  }

  getReferralCode(): Observable<any> {
    const url = `${this.endPoint}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapperService.getFromApiGateWay(options);
  }

  postGenerateReferralCodePublic(data: { email: string }): Observable<IReferralCode> {
    const url = `${this.endPointPublic}/GenerateReferralCode`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapperService.postFromApiGateWay(options).pipe(
      map((response: ApiResponse<IReferralCode>) => {
        return (response.data ? response.data : null) as IReferralCode
      })
    );
  }

  postReferralRequestPublic(data: IReferModel): Observable<IReferralResponse> {
    const url = `${this.endPointPublic}/Request`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapperService.postFromApiGateWay(options).pipe(
      map((response: ApiResponse<IReferralResponse>) => {
        return (response.data ? response.data : null) as IReferralResponse
      })
    );
  }

  GetMyEarning(userId: any, data: any): Observable<any> {
    const url = `${this.endPoint}/my-earning/${userId}`; //use private end point
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapperService.postFromApiGateWay(options);
  }
}

