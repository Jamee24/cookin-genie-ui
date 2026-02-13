/* eslint-disable @typescript-eslint/no-explicit-any */
import { Injectable } from '@angular/core';
import {
  HttpWrapperService,
  IHttpRequestOptions,
} from '../http-wrapper.service';
import { Observable, Subject } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class ManageSchedularService {
  constructor(private _httpWrapper: HttpWrapperService) {}
  private manageSchedularListViewSubject = new Subject<any>();
  genieMenuListViewData = this.manageSchedularListViewSubject.asObservable();
  post(data: any): Observable<any> {
    const url = 'ManageSchedular';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.post(options);
  }
  get(): Observable<any> {
    const url = 'ManageSchedular';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.get(options);
  }
  setManageSchedularListView() {
    this.get().subscribe((result) => {
      this.manageSchedularListViewSubject.next(result.data);
    });
  }
}
