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
export class GiftCertificateService {
  constructor(private _httpWrapper: HttpWrapperService) {}

  private giftCertificateListViewSubject = new Subject<any>();
  giftCertificateListViewSubjectViewData =
    this.giftCertificateListViewSubject.asObservable();

  list(data: any): Observable<any> {
    const url = 'gift/list';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.post(options);
  }

  Userlist(data: any): Observable<any> {
    const url = 'gift/UserList';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.post(options);
  }

  post(data: any): Observable<any> {
    const url = 'gift';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = false;
    options.body = data;
    return this._httpWrapper.post(options);
  }

  delete(Id: any): Observable<any> {
    const url = 'menuItem/item/' + Id;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = false;
    return this._httpWrapper.delete(options);
  }

  setGiftCertificateListView(data: any) {
    this.list(data).subscribe((result) => {
      this.giftCertificateListViewSubject.next(result.data);
    });
  }

  AssignGiftCertificate(data: any, Id: any): Observable<any> {
    const url = 'gift/AssignGift/' + Id;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.post(options);
  }
  AssignGiftCertificateToUnRegisteredUsers(data: any): Observable<any> {
    const url = 'gift/UnRegisteredUsers';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.post(options);
  }

  validationCheck(data: any): Observable<any> {
    const url = 'gift/validate';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.post(options);
  }
  get(id: any): Observable<any> {
    const url = 'gift/giftId/' + id;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.get(options);
  }

  addGiftCertificate(data: any): Observable<any> {
    const url = 'gift/addgift';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.post(options);
  }
  validateGiftCard(giftCode: any): Observable<any> {
    const url = 'gift/validateGiftCard/' + giftCode;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.get(options);
  }

  getGiftCard(): Observable<any> {
    const url = 'gift/giftCertificate';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.get(options);
  }

  getCustomerGiftCard(data: any): Observable<any> {
    const url = 'gift/customergift';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.post(options);
  }
}
