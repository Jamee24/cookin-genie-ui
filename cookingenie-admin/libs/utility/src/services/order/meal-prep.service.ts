import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import {
  HttpWrapperService,
  IHttpRequestOptions,
} from '../http-wrapper.service';

@Injectable({
  providedIn: 'root',
})
export class MealPrepService {
  private genieDishesUrl = 'gp/GenieProfile/dishes/';
  private genieMealPrepsUrl = 'g/MealPrep/list';
  private genieMealPrepUrl = 'g/MealPrep';
  private gpMealPrepUrl = 'gp/MealPrep';

  constructor(private httpWrapper: HttpWrapperService) {}

  getAllMealPrepDishesByGenieId(genieId: any): Observable<any> {
    const url = this.genieDishesUrl + genieId;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper.getFromApiGateWay(options);
  }

  getMealPrepListByGenieId(data: any): Observable<any> {
    const url = this.genieMealPrepsUrl;
    const options: IHttpRequestOptions = { url: url };
    options.body = data;
    options.disableNotification = true;
    return this.httpWrapper.postFromApiGateWay(options);
  }

  getMealPrepById(id: any): Observable<any> {
    const url = `${this.gpMealPrepUrl}/${id}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper.getFromApiGateWay(options);
  }

  saveMealPrep(data: any): Observable<any> {
    const url = `${this.gpMealPrepUrl}`;
    const options: IHttpRequestOptions = { url: url };
    options.body = data;
    options.disableNotification = true;
    return this.httpWrapper.postFromApiGateWay(options);
  }

  updateMealPrep(data: any): Observable<any> {
    const url = `${this.gpMealPrepUrl}`;
    const options: IHttpRequestOptions = { url: url };
    options.body = data;
    options.disableNotification = true;
    return this.httpWrapper.putFromApiGateWay(options);
  }

  getAllGenieOfMealPrep(data: any): Observable<any> {
    const url = `${this.genieMealPrepUrl}/genies`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.getFromApiGateWay(options);
  }

  getDishInMealPreps(dishId: any): Observable<any> {
    const url = `${this.genieMealPrepUrl}/mealprep/${dishId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper.getFromApiGateWay(options);
  }

  updateMealPrepStatus(data: any): Observable<any> {
    const url = `${this.gpMealPrepUrl}/status`;
    const options: IHttpRequestOptions = { url: url };
    options.body = data;
    options.disableNotification = true;
    return this.httpWrapper.postFromApiGateWay(options);
  }

  deleteMealPrep(id: any): Observable<any> {
    const url = `${this.gpMealPrepUrl}/${id}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper.deleteFromApiGateWay(options);
  }

  mealPrepAdminList(data: any): Observable<any> {
    const url = `${this.genieMealPrepUrl}/list/admin`;
    const options: IHttpRequestOptions = { url: url };
    options.body = data;
    options.disableNotification = true;
    return this.httpWrapper.postFromApiGateWay(options);
  }

  mealPrepGenieList(): Observable<any> {
    const url = `${this.genieMealPrepUrl}/genies/list`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper.getFromApiGateWay(options);
  }
}
