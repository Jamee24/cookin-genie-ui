import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import {
  HttpWrapperService,
  IHttpRequestOptions,
} from '@cookingenie/utility';

@Injectable({
  providedIn: 'root',
})
export class RequestDishService {
  private customerBaseUrl = 'u/Customer';

  constructor(private _httpWrapper: HttpWrapperService) {}

  list(data: any): Observable<any> {
    let url = 'customer/RequestDish';
    let options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.post(options);
  }
  genieDropDown(): Observable<any> {
    let url = 'genie/dropdown';
    let options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.get(options);
  }

  getRequestDishList(data: any): Observable<any> {
    let url = `${this.customerBaseUrl}/GetDishRequestList`;
    let options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }
}
