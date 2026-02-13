/* eslint-disable @typescript-eslint/no-explicit-any */
import { Injectable } from '@angular/core';
import {
  HttpWrapperService,
  IHttpRequestOptions,
} from '../http-wrapper.service';
import { Observable, BehaviorSubject } from 'rxjs';
import { BsDatepickerConfig } from 'ngx-bootstrap/datepicker';
import * as moment from 'moment';
@Injectable({
  providedIn: 'root',
})
export class GenieScheduleService {
  private TimeAvailability = new BehaviorSubject<any>(null);
  TimeAvailabilityList = this.TimeAvailability.asObservable();
  bsConfig: Partial<BsDatepickerConfig>;
  colorTheme = 'theme-dark-blue';

  private genieApiUrl = 'g/genie';

  private genieAvailabilityApiUrl = 'g/avaliablity';

  constructor(private _httpWrapper: HttpWrapperService) {
    this.bsConfig = Object.assign(
      {},
      {
        containerClass: this.colorTheme,
        isAnimated: true,
        showWeekNumbers: false,
      }
    );
  }

  // NEW MICROSERVICE API CALLING FUNCTION
  GetAvailabilitySlots(): Observable<any> {
    const url = `${this.genieAvailabilityApiUrl}/slotRange`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }
  checkUplcomingOrders(data: any, genieId: any): Observable<any> {
    const url = `${this.genieAvailabilityApiUrl}/${genieId}/upcomingOrders`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  GetTimeSlot(): Observable<any> {
    const url = `${this.genieApiUrl}/TimeSlot`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  GetSlotGap(): Observable<any> {
    const url = `${this.genieAvailabilityApiUrl}/minimumSlotGap`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  SetGenieAvailabilities(data: any): Observable<any> {
    const url = `${this.genieApiUrl}/SaveGenieAvaliablity`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  GetGenieAvailabilitiesById(genieId: any): Observable<any> {
    const url = `${this.genieAvailabilityApiUrl}/${genieId}/weekly`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  GetGenieAvailabilitiesByIdActiveTab(data: any): Observable<any> {
    const url = `${this.genieAvailabilityApiUrl}/GetGenieAvaliablityForAdmin`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  SaveGenieAvailability(data: any): Observable<any> {
    const url = `${this.genieAvailabilityApiUrl}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  ChangeGenieAvailabilitiesStatus(data: any): Observable<any> {
    const url = `${this.genieApiUrl}/ChangeAvailablityStatus`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.putFromApiGateWay(options);
  }

  // OL API CALLING FUNCTION
  timeSlot(): Observable<any> {
    const url = 'schedule';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.get(options);
  }

  genieScheduleList(id: any): Observable<any> {
    const model = {
      UserCurrentDate: moment().format('MM/DD/YYYY'),
      GenieId: id,
    };
    const url = 'genie/schedule/genie';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = model;
    return this._httpWrapper.post(options);
  }

  post(data: any): Observable<any> {
    const url = 'schedule';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.post(options);
  }

  insertGenieAvailablity(data: any): Observable<any> {
    const url = 'Schedule/new';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.post(options);
  }

  delete(id: any): Observable<any> {
    const url = 'schedule/schedule/' + id;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.delete(options);
  }

  DeactivateAllSlots(chefId: any): Observable<any> {
    const url = 'schedule/DeactivateAllSlots/' + chefId;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.delete(options);
  }

  getScheduleById(id: any, scheduleId: any): Observable<any> {
    const url = 'schedule/genie/' + id + '/schedule/' + scheduleId;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.get(options);
  }

  getTimeSlotsById(id: any) {
    this.genieScheduleList(id).subscribe((data) =>
      this.TimeAvailability.next(data.data)
    );
  }
}
