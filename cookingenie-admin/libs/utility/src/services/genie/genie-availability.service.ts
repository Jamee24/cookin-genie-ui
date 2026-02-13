import { Injectable } from '@angular/core';
import {
  HttpWrapperService,
  IHttpRequestOptions,
} from '../http-wrapper.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class GenieAvailabilityService {
  private availability = 'gp/Avaliablity';
  private orderEndPoint = 'op/order';

  constructor(private httpWrapper: HttpWrapperService) {}

  saveWeeklyAvailability(data: any): Observable<any> {
    const url = `${this.availability}/weekly`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.postFromApiGateWay(options);
  }

  updateWeeklyAvailability(data: any): Observable<any> {
    const url = `${this.availability}/weekly`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.putFromApiGateWay(options);
  }

  updateSingleWeekdayAvailability(data: any): Observable<any> {
    const url = `${this.availability}/weekday`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.putFromApiGateWay(options);
  }

  getWeeklyAvailability(id: string): Observable<any> {
    const url = `${this.availability}/weekly/${id}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper.getFromApiGateWay(options);
  }

  getMonthlyAvailabilities(data: any): Observable<any> {
    const url = `${this.availability}/monthly`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.postFromApiGateWay(options);
  }

  overrideAvailabilities(data: any): Observable<any> {
    const url = `${this.availability}/override`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.postFromApiGateWay(options);
  }

  deleteOverrideAvailability(data: any, orderId: any): Observable<any> {
    const url = `${this.availability}/override/${orderId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.deleteFromApiGateWay(options);
  }

  getMonthlyOrders(data: any): Observable<any> {
    const url = `${this.orderEndPoint}/orders`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.postFromApiGateWay(options);
  }
}
