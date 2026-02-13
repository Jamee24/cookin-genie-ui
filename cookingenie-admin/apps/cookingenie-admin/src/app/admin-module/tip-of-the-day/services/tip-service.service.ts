import { Injectable } from '@angular/core';
import {
  HttpWrapperService,
  IHttpRequestOptions,
} from '@cookingenie/utility';

@Injectable({
  providedIn: 'root',
})
export class TipServiceService {
  private genieBaseUrl = 'g/Genie';

  constructor(private _httpWrapper: HttpWrapperService) {}

  TipOfTheDayList(data: any) {
    let url = 'g/Genie/TipOfTheDayList';
    let options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  DeleteTipOfTheDay(id: any) {
    var model = {
      TipOfTheDayId: id,
    };
    let url = 'g/Genie/TipOfTheDay';
    let options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = model;
    return this._httpWrapper.deleteFromApiGateWay(options);
  }

  AddTipOfTheDay(data: any) {
    let url = 'g/Genie/TipOfTheDay';
    let options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }
}
