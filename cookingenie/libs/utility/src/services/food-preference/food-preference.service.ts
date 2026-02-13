/* eslint-disable @typescript-eslint/no-explicit-any */
import { Injectable } from "@angular/core";
import { Observable } from 'rxjs';
import { HttpWrapperService, IHttpRequestOptions } from "../http-wrapper.service";

@Injectable({
  providedIn: 'root'
})
export class FoodPreferenceService {

  constructor(
    private _httpWrapper: HttpWrapperService,
  ) { }

  foodPreference() {
    const url = 'u/customer/MyProfile/FoodPreferences';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options)
  }

  updatePreference(data: any) {
    const endPoint = 'u/customer/MyProfile/AddFoodPreferences';
    const options: IHttpRequestOptions = { url: endPoint };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options)
  }

  getDietaryRestriction(userId: any): Observable<any> {
    const url = 'u/customer/getDietary/' + userId;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options)
  }

  updateDietary(data: any) {
    const endPoint = 'u/customer/UpdateDietaryRestriction';
    const options: IHttpRequestOptions = { url: endPoint };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options)
  }

}

