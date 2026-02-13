import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { HttpWrapperService, IHttpRequestOptions } from '../http-wrapper.service';

@Injectable({
  providedIn: 'root'
})
export class HomeService {

  constructor(
    private httpWrapperService: HttpWrapperService,
  ) { }

  HeaderUpdateSubject: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);
  HeaderUpdateSubjectObs = this.HeaderUpdateSubject.asObservable();

  UpdateHeader(data: boolean): void {
    this.HeaderUpdateSubject.next(data);
  }
  SearchUpdateSubject: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);
  SearchUpdateSubjectObs = this.SearchUpdateSubject.asObservable();

  UpdateHeaderSearch(data: boolean): void {
    this.SearchUpdateSubject.next(data);
  }

  private readonly trackdeskBaseUrl = 'op/TrackDesk/create/click'
  private readonly geniepublicbaseUrl = 'gp/Genie'
  private readonly dishpublicbaseUrl = 'gp/Dish'
  private readonly CuisinepublicbaseUrl = 'gp/Cuisine';
  private readonly hubspotUrl = 'up/HubSpot';

  public CreateHubSpotUser(data: any): Observable<any> {
    const url = `${this.hubspotUrl}/create/contact`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapperService.postFromApiGateWay(options);
  }
  public HubSpotPhaseSecond(data: any): Observable<any> {
    const url = `${this.hubspotUrl}/update/zipcode`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapperService.putFromApiGateWay(options);
  }
  public GetCuisineListForCravingDish(data: any): Observable<any> {
    const url = `${this.CuisinepublicbaseUrl}/craving/list`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapperService.postFromApiGateWay(options);
  }

  public GetCravingDish(data: any): Observable<any> {
    const url = `${this.dishpublicbaseUrl}/craving/cuisine/${data.CuisineId}/fetch/${data.Count}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapperService.postFromApiGateWay(options);
  }

  public GetGenieForMeet(): Observable<any> {
    const url = `${this.geniepublicbaseUrl}/home/meetourgenie/fetch/3`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapperService.getFromApiGateWay(options);
  }

  public GetDishGenieCount(data: any): Observable<any> {
    const url = `${this.geniepublicbaseUrl}/HomeSearchHelpList`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapperService.postFromApiGateWay(options);
  }

  public GetPortionSizes(): Observable<any> {
    const url = `${this.geniepublicbaseUrl}/PortionSize`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapperService.getFromApiGateWay(options)
  }

  public CreateTrackdeskClick(data: any): Observable<any> {
    const url = `${this.trackdeskBaseUrl}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapperService.postFromApiGateWay(options);
  }

}
