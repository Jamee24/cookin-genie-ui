import { Injectable } from '@angular/core';
import {
  HttpWrapperService,
  IHttpRequestOptions,
} from '../http-wrapper.service';
import { Observable, Subject, BehaviorSubject } from 'rxjs';
import * as moment from 'moment';

@Injectable({
  providedIn: 'root',
})
export class ZipCodeSearchService {
  public dataSource = new Subject<any>();
  data = this.dataSource.asObservable();
  public dataSourceCusines = new Subject<any>();
  public zipSearchData$: BehaviorSubject<any> = new BehaviorSubject<any>([]);
  public currentPosition$: BehaviorSubject<any> = new BehaviorSubject<any>([]);
  private genieApiBasePath = 'gp/Genie';
  constructor(private _httpWrapper: HttpWrapperService) {}

  getZipCodeFood(zSearchModel: any): Observable<any> {
    zSearchModel.Currentdate = moment().format('MM/DD/YYYY');
    const filter = JSON.parse(localStorage.getItem('filters') || '');
    if (filter != null && filter.dateRange != null) {
      zSearchModel.dateRange = filter.dateRange;
    }
    if (zSearchModel.dateRange instanceof Array) {
      zSearchModel.dateRange = null;
    }

    let url = 'genie/zipsearch';
    let options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = zSearchModel;
    return this._httpWrapper.post(options);
  }

  getGeniesAvailablities(data: any): Observable<any> {
    let url = 'genie/avaliablies';
    let options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.post(options);
  }

  setZipCodeList(zSearchModel: any) {
    this.getZipCodeFood(zSearchModel).subscribe((data) => {
      this.dataSource.next(data);
      let filterStorage = JSON.parse(JSON.stringify(data.data.filter));
      localStorage.setItem('filters', JSON.stringify(filterStorage));

      this.zipSearchData$.next(data);
    });
  }

  public getPosition(): Observable<any> {
    return new Observable((observer) => {
      navigator.geolocation.watchPosition((pos) => {
        observer.next(pos);
      }),
        () => {},
        {
          enableHighAccuracy: true,
        };
    });
  }

  GetGenieZipSearch(data: any): Observable<any> {
    let url = 'g/genie/SearchGenie';
    let options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }
}
