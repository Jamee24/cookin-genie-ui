import { Injectable } from '@angular/core';
import { Observable, pipe } from 'rxjs';
import {
  HttpWrapperService,
  IHttpRequestOptions,
} from '../http-wrapper.service';

@Injectable({
  providedIn: 'root',
})
export class GeographyService {
  constructor(private _httpWrapper: HttpWrapperService) {}

  getstate(): Observable<any> {
    const url = 'Dropdown/state';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.get(options);
  }

  validdateZipCode(data: any): Observable<any> {
    const url = 'Dropdown/validateZipCode/' + data;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.get(options);
  }

  validateState(data: any) {
    const url = 'Dropdown/validateState';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.post(options);
  }
  validateCity(data: any): Observable<any> {
    const url = 'Dropdown/validateCity';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.post(options);
  }

  validateZipCode(data: any) {
    const url = 'Dropdown/validateZipCode';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.post(options);
  }

  getStateByCityId(cityId: any): Observable<any> {
    const url = 'Dropdown/state/' + cityId;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.get(options);
  }

  getcity(stateid: any): Observable<any> {
    const url = 'Dropdown/city/' + stateid;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.get(options);
  }

  getcities(): Observable<any> {
    const url = 'Dropdown/cities';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.get(options);
  }

  getcitiesByName(cityName: any): Observable<any> {
    const url = 'Dropdown/getCities/' + cityName;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.get(options);
  }

  getzip(cityid: any): Observable<any> {
    const url = 'Dropdown/zip/' + cityid;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.get(options);
  }

  getzipsearch(zip: any): Observable<any> {
    const url = 'Dropdown/zipsearch/' + zip;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.get(options);
  }

  // Micro Service API's FUNCTIONs
  getstateFromMicroservice(): Observable<any> {
    const data = {
      Name: '',
    };
    const url = 'u/User/State';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  getCityFromMicroservice(stateId: any): Observable<any> {
    const data = {
      City: '',
      StateId: stateId,
    };
    const url = 'u/User/Cities';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  getZipCodeFromMicroservice(cityId: any): Observable<any> {
    const data = {
      CityId: cityId,
    };
    const url = 'u/User/ZipCode';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }
}
