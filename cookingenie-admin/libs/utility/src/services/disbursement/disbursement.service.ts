/* eslint-disable @typescript-eslint/no-explicit-any */
import { Injectable } from '@angular/core';
import { HttpWrapperService, IHttpRequestOptions } from '../http-wrapper.service';
@Injectable({
  providedIn: 'root',
})
export class DisbursementService {
  private disbursementBaseUrl = 'disbursement/Disbursement';
  private senddotBaseUrl = 'disbursement/SendDot';
  constructor(private _httpWrapper: HttpWrapperService) { }
  UpdateDisbursementDetails(data: any) {
    const url = `${this.disbursementBaseUrl}/UpdateDisbursementDetail`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.putFromApiGateWay(options);
  }
  GetDisbursementDetail(data: any) {
    const url = `${this.disbursementBaseUrl}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }
  PayToGenie(data: any) {
    const url = `${this.senddotBaseUrl}/Pay`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }
  RejectDisbursement(disbursementId: any) {
    const url = `${this.disbursementBaseUrl}/RejectAdvancePaymentRequest/${disbursementId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }
  RequestForAdvancePayment(data: any) {
    const url = `${this.disbursementBaseUrl}/AdvancePaymentRequest`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  RequestForAdvancePaymentEmail(data: any) {
    const url = `${this.disbursementBaseUrl}/AdvancePaymentRequestNotificationToGenie`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }
}
