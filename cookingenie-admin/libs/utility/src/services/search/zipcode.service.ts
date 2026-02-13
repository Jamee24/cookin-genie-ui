/* eslint-disable @typescript-eslint/no-explicit-any */
import { Injectable } from '@angular/core';
import { Subject, Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';
import * as CryptoJS from 'crypto-js';
import { EncryptKey, DecryptKey } from '../../config/global.config';
@Injectable({
  providedIn: 'root',
})
export class ZipcodeService {
  getLangLat = new Subject<any>();
  zipCode: Subject<any> = new Subject();

  encryptKey = EncryptKey;
  decryptKey = DecryptKey;
  // getzipCode = this.zipCode.asObservable();

  constructor(private http: HttpClient) { }

  getcordinate(): void {
    let _that: this;
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(function (Position) {
        setTimeout(() => {
          _that.getLangLat.next(Position);
          _that.getLocationZipcode(Position).subscribe((data) => {
            // _that.zipCode.next(data);
            // _that.setZipCode(data);
            localStorage.setItem(
              'myZipCode',
              CryptoJS.AES.encrypt(data, _that.encryptKey).toString()
            );
          });
        }, 40);
      });
    }
  }

  // getzipCode(): Observable<any> {
  //   return this.zipCode.asObservable();
  // }

  getLocationZipcode(_position: any): Observable<any> {
    return this.http
      .get(
        'https://maps.googleapis.com/maps/api/geocode/json?latlng=' +
        _position.coords.latitude +
        ',' +
        _position.coords.longitude +
        '&key=AIzaSyBx2BDQ7bohMAcyWgBniG7VOQ_OzjXo_II' +
        '&sensor=false'
      )
      .pipe(
        map((data) => {
          let _data = null;
          data['results'].find((item, i) => {
            const data = item.address_components.find((val) => {
              if (val.types[0] === 'postal_code') {
                _data = val['long_name'];
              }
            });
          });
          return _data;
        })
      );
  }

  setZipCode(zipId: any) {
    localStorage.removeItem('zipCode');
    localStorage.setItem(
      'zipCode',
      CryptoJS.AES.encrypt(zipId, this.encryptKey).toString()
    );
  }

  get getZipCode() {
    if (localStorage.getItem('zipCode')) {
      return CryptoJS.AES.decrypt(
        localStorage.getItem('zipCode'),
        this.encryptKey
      ).toString(CryptoJS.enc.Utf8);
    } else {
      return '';
    }
  }

  get CurentgetZipCode() {
    if (localStorage.getItem('myZipCode')) {
      return CryptoJS.AES.decrypt(
        localStorage.getItem('myZipCode'),
        this.encryptKey
      ).toString(CryptoJS.enc.Utf8);
    } else {
      return '';
    }
  }
}
