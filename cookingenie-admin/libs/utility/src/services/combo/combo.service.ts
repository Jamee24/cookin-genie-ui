/* eslint-disable @typescript-eslint/no-explicit-any */
import { Injectable } from '@angular/core';
import { HttpWrapperService, IHttpRequestOptions } from '../http-wrapper.service';
import { Observable } from 'rxjs';
import { Guid } from 'guid-typescript';
@Injectable({
  providedIn: 'root',
})
export class ComboService {
  private comboBaseUrl = 'g/Combo';
  private geniebaseUrl = 'g/Genie';
  constructor(private _httpWrapper: HttpWrapperService) {}

  getGenieListing(): Observable<any> {
    const url = `${this.comboBaseUrl}/combogenies`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }
  getPortionSizes(): Observable<any> {
    const url = `${this.geniebaseUrl}/combo/portionsize`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }
  getComboDetail(comboId: any): Observable<any> {
    const url = `${this.comboBaseUrl}/${comboId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  deleteCombo(comboId: any): Observable<any> {
    const url = `${this.comboBaseUrl}/${comboId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.deleteFromApiGateWay(options);
  }

  comboStatusChange(comboId: any, statusId: any): Observable<any> {
    const url = `${this.comboBaseUrl}/${comboId}/status/${statusId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.putFromApiGateWay(options);
  }
  getCategoryDishListing(data: any) {
    const url = `${this.comboBaseUrl}/cateogryDish`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  getCategoryListing(data: any) {
    const url = `${this.comboBaseUrl}/cateogry`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  postCombo(data: any) {
    const url = `${this.comboBaseUrl}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  getCategoryDishes(data: any) {
    const url = `${this.comboBaseUrl}/cateogryDish`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  getComboListing(data: any) {
    const url = `${this.comboBaseUrl}/ComboList`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  getComboFullDetail(comboId: any): Observable<any> {
    const url = `${this.comboBaseUrl}/ComboDetail/${comboId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  getGenieOfCombos(data: any): Observable<any> {
    const url = `${this.comboBaseUrl}/genieOfCombos`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  getDishOfCombos(dishId: Guid): Observable<any> {
    const url = `${this.comboBaseUrl}/DishOfCombos/${dishId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }
}
