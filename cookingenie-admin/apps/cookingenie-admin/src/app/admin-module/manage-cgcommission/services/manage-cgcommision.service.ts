import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject } from 'rxjs';
import { ICGCModel } from '../model/cgcommision.model';
import { HttpWrapperService, IHttpRequestOptions } from '@cookingenie/utility';
import { mode } from 'crypto-js';
@Injectable({
  providedIn: 'root',
})
export class ManageCGCommissionService {
  private GCCommissionBaseUrl = 'disbursement/GlobalCommission';
  constructor(private _httpWrapper: HttpWrapperService) {}
  public model = {} as ICGCModel;

  GetGlobalCommissions(data: any) {
    let url = `${this.GCCommissionBaseUrl}/GetGlobalCommisionList`;
    let options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  insertCGCommission(data: any): Observable<any> {
    let url = `${this.GCCommissionBaseUrl}`;
    let options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }
}
