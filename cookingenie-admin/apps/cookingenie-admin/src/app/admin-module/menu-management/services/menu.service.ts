import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { map } from 'rxjs/internal/operators/map';
import {
  HttpWrapperService,
  IHttpRequestOptions,
} from '@cookingenie/utility';

@Injectable({
  providedIn: 'root',
})
export class MenuService {
  constructor(private _httpWrapper: HttpWrapperService) {}

  GetGenies() {
    let url = 'gp/Genie/GenieDropDownList';
    let options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  GetCusine(): Observable<any> {
    let url = 'gp/Genie/CuisineDropDownList';
    let options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  getTagList(): Observable<any> {
    let url = 'gp/Genie/TagDropDownList';
    let options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  GetDish() {
    let url = 'gp/Genie/DishDropDownList';
    let options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  getMenuItemList(data: any): Observable<any> {
    let url = 'gp/Genie/PriceBulkUpdate';
    let options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  menuItemPriceArchive(data: any): Observable<any> {
    let url = 'gp/Genie/DishPriceArchive';
    let options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }
  updateBulkPrice(data: any): Observable<any> {
    let url = 'gp/Genie/UpdateBulkPrice';
    let options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  updateMenuItemName(data: any): Observable<any> {
    let url = 'gp/Genie/UpdateDishName';
    let options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  PostCusinies(data: any): Observable<any> {
    let url = 'gp/Cuisine';
    let options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  GetCusiniesList(data: any): Observable<any> {
    let url = 'gp/Cuisine/CuisineList';
    let options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  DeleteCuinies(id: any): Observable<any> {
    let url = 'gp/Genie/Cuisine';
    let options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = id;
    return this._httpWrapper.deleteFromApiGateWay(options);
  }

  PostCategory(data: any): Observable<any> {
    let url = 'gp/Genie/NewCategory';
    let options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  GetCategoryList(data: any): Observable<any> {
    let url = 'gp/Genie/CategoryList';
    let options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  DeleteCategory(id: any): Observable<any> {
    let url = 'gp/Genie/Category';
    let options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = id;
    return this._httpWrapper.deleteFromApiGateWay(options);
  }

  GetPortionSizeList() {
    let url = 'gp/Genie/PortionSize';
    let options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  getDietaryRestriction(data: any): Observable<any> {
    let url = 'u/customer/DietaryList';
    let options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  PostDietary(data: any): Observable<any> {
    let url = 'u/customer/UpdateDietray';
    let options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }
}
