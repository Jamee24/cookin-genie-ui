/* eslint-disable @typescript-eslint/no-explicit-any */
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import {
  HttpWrapperService,
  IHttpRequestOptions,
} from '../http-wrapper.service';

@Injectable({
  providedIn: 'root',
})
export class TagManagementService {
  private genieBaseUrl = 'g/Genie';

  constructor(private _httpWrapper: HttpWrapperService) {}

  itemTagList(data: any) {
    const url = 'g/Genie/TagList';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  deleteTag(id: any) {
    const model = {
      TagId: id,
    };
    const url = 'g/Genie/Tag';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = model;
    return this._httpWrapper.deleteFromApiGateWay(options);
  }

  searchTagByName() {
    const url = 'g/Genie/TagListForDish';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  insertItemTag(data: any) {
    const url = 'g/Genie/Tag';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  GetTagDrodownList(): Observable<any> {
    const url = `${this.genieBaseUrl}/TagDropDownList`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }
}
