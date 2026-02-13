import { Injectable } from '@angular/core';
import {
  HttpWrapperService,
  IHttpRequestOptions,
} from '../http-wrapper.service';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class ItemCategoryService {
  private genieBaseUrl = 'g/Genie';

  constructor(private _httpWrapper: HttpWrapperService) {}

  //  getCategoryList(): Observable<any> {
  //      let url = "Category";
  //      let options: IHttpRequestOptions = { url: url };
  //      options.disableNotification = true;
  //      return this._httpWrapper.get(options);
  //}

  GetCategoryList(): Observable<any> {
    const url = `${this.genieBaseUrl}/CategoryList`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  GetCategoryDropdownList(): Observable<any> {
    const url = `${this.genieBaseUrl}/CategoryDropdownList`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }
}
