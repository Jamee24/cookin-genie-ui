import {
  HttpWrapperService,
  IHttpRequestOptions,
} from '../http-wrapper.service';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class SurveyService {
  constructor(
    private _httpWrapper: HttpWrapperService,
  ) {}
  private userSecureBaseUrl = 'u/User';
  getSurveyList(data: any) {
    const url = `${this.userSecureBaseUrl}/GetExitSurvey`;
    const options: IHttpRequestOptions = { url: url };
    options.body = data;
    options.disableNotification = true;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  AddGeniePayoutMethod(data: any) {
    const url = 'disbursement/SendDot/AddPayoutMethod';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  GetGeniePayoutMethodList(genieId: any) {
    const url = 'disbursement/Payee/GetPayeePayoutAccounts/' + genieId;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  SetPrimaryGeniePayoutMethod(payeeAccountId: any) {
    const url = 'disbursement/Payee/ChangePrimaryAccount/' + payeeAccountId;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.putFromApiGateWay(options);
  }

  DeleteGeniePayoutMethod(payeeAccountId: any) {
    const url = 'disbursement/Payee/DeletePayoutAccount/' + payeeAccountId;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.deleteFromApiGateWay(options);
  }
}
