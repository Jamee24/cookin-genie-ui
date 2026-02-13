import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import {
  HttpWrapperService,
  IHttpRequestOptions,
} from '../http-wrapper.service';

@Injectable({
  providedIn: 'root',
})
export class NewGenieListService {
  constructor(private _httpWrapper:   HttpWrapperService,
  ) {}
  list(): Observable<any> {
    const url = 'cookwithus';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.get(options);
  }

  approved(id: any): Observable<any> {
    const url = 'cookwithus/approve/' + id;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = false;
    return this._httpWrapper.get(options);
  }

  deny(id: any): Observable<any> {
    const url = 'cookwithus/reject/' + id;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = false;
    return this._httpWrapper.get(options);
  }
}
