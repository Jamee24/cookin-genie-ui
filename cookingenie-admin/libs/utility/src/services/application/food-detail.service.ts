import { Injectable } from '@angular/core';
import {
  HttpWrapperService,
  IHttpRequestOptions,
} from '../http-wrapper.service';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class FoodDetailService {
  foodDetailSubject: Subject<any> = new Subject<any>();
  foodDetailObservable = this.foodDetailSubject.asObservable();

  constructor(private _httpWrapper: HttpWrapperService) {}

  foodDetailList(data: any) {
    const url = 'menuItem/genieMenuItems';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.post(options);
  }

  foodDetailDataFun(data: any) {
    this.foodDetailList(data).subscribe((result) => {
      if (result) {
        this.foodDetailSubject.next(result);
      }
    });
  }
}
