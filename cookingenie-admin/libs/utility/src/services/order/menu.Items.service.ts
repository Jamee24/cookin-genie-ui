/* eslint-disable @typescript-eslint/no-explicit-any */
import { Injectable } from '@angular/core';
import {
  HttpWrapperService,
  IHttpRequestOptions,
} from '../http-wrapper.service';
import { Observable, BehaviorSubject } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class MenuItemsService {
  private genieBaseUrl = 'g/Genie';
  private dishBaseUrl = 'g/dish';
  private comboBaseUrl = 'g/Combo';
  private spoonacularBaseUrl = 'g/Spoonacular';

  constructor(private _httpWrapper: HttpWrapperService) {}

  // NEW MICROSERVICE API CALL FUNCTIONS
  GetDishList(data: any): Observable<any> {
    const url = `${this.genieBaseUrl}/DishList`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  GetDishByDishId(dishId: any): Observable<any> {
    const url = `${this.genieBaseUrl}/Dish/${dishId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  insertRawMaterial(data: any): Observable<any> {
    // let url = "menuItem/rawmaterial";
    const url = `${this.genieBaseUrl}/DishRawMaterial`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  deleteRawMaterial(id: any): Observable<any> {
    //let url = "menuItem/rawmaterial/" + Id;
    const url = `${this.genieBaseUrl}/RemoveRawMaterial/${id}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.deleteFromApiGateWay(options);
  }
  getRawMaterial(id: any): Observable<any> {
    //let url = 'menuItem/rawmaterial/' + id;
    const url = `${this.genieBaseUrl}/DishRawMaterial/${id}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  getLandingPageDishes(data: any): Observable<any> {
    const url = `${this.genieBaseUrl}/LandingPageDishesList`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  UpdateIsHomeDish(dishId: any): Observable<any> {
    const url = `${this.genieBaseUrl}/IsHomeDishStatusChange/${dishId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.putFromApiGateWay(options);
  }

  GetCuisineDropdownList(): Observable<any> {
    const url = `${this.genieBaseUrl}/CuisineDropDownList`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  GetGenieDropdownList(): Observable<any> {
    const url = `${this.genieBaseUrl}/GenieDropDownList`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  saveDish(data: any): Observable<any> {
    const url = `${this.genieBaseUrl}/Dish`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = false;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  GetPortionSizes(): Observable<any> {
    const url = `${this.genieBaseUrl}/PortionSize`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  // OLD API CALLING FUNCTIONS
  private genieMenuListViewBS = new BehaviorSubject<any>(null);
  genieMenuListViewData = this.genieMenuListViewBS.asObservable();

  getCusine(): Observable<any> {
    const url = 'Dropdown/allcusines';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.get(options);
  }

  updateItemSequenceNo(id: any, sequenceNo: any): Observable<any> {
    const url = `${this.dishBaseUrl}/${id}/SequenceNo/${sequenceNo}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.putFromApiGateWay(options);
  }

  list(data: any): Observable<any> {
    const url = 'menuItem/genie/' + data.genieId;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.post(options);
  }

  get(menuItemId: any): Observable<any> {
    const url = 'menuItem/menuitem/' + menuItemId;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.get(options);
  }

  getDishById(dishId: any): Observable<any> {
    const url = 'gp/Genie/Dish/' + dishId;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  //post(data: any): Observable<any> {
  //  let url = "gp/Genie/Dish";
  //  let options: IHttpRequestOptions = { url: url };
  //  options.disableNotification = false;
  //  options.body = data;
  //  return this._httpWrapper.postFromApiGateWay(options)
  //}

  delete(Id: any): Observable<any> {
    const url = 'menuItem/item/' + Id;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = false;
    return this._httpWrapper.delete(options);
  }

  setGenieMenuListView(genieId: any) {
    this.list(genieId).subscribe((result) => {
      this.genieMenuListViewBS.next(result.data);
    });
  }
  changeDishStatus(menuItemId: any, menuStatus: any): Observable<any> {
    const url = `${this.genieBaseUrl}/changemenuItemStatus/${menuItemId}/${menuStatus}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = false;
    return this._httpWrapper.putFromApiGateWay(options);
  }

  changeApproveStatus(data: any): Observable<any> {
    const url = `${this.genieBaseUrl}/changeApproveStatus`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = false;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  pendingMenuItems(data: any): Observable<any> {
    const url = `${this.dishBaseUrl}/pending`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  listAllHomePageMenuItem(data: any): Observable<any> {
    const url = 'ManageHomeScreen/HomePage/List';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.post(options);
  }
  removeHomePageMenuItem(id: any): Observable<any> {
    const url = 'ManageHomeScreen/removeHomePageMenuItem/' + id;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.get(options);
  }
  addHomePageMenuItem(id: any): Observable<any> {
    const url = 'ManageHomeScreen/addHomePageMenuItem/' + id;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.get(options);
  }

  getCusineforLandingPageSetting(): Observable<any> {
    const url = 'ManageHomeScreen/Cuisines';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.get(options);
  }
  comboStatusChange(comboId: any, statusId: any): Observable<any> {
    const url = `${this.comboBaseUrl}/${comboId}/status/${statusId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.putFromApiGateWay(options);
  }
  GetComboList(data: any): Observable<any> {
    const url = 'g/Combo/comboForGenieMenu';
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.postFromApiGateWay(options);
  }

  deleteCombo(comboId: any): Observable<any> {
    const url = 'g/Combo/' + comboId;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.deleteFromApiGateWay(options);
  }
  getCategories(genieId: any): Observable<any> {
    const url = 'g/Genie/CategoryRestriction/' + genieId;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  fetchCategory(genieId: any): Observable<any> {
    const url = 'g/Genie/dish/category/' + genieId;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }

  updateDishPerCategory(data: any): Observable<any> {
    const url = `${this.dishBaseUrl}/UpdateDishPerCategory`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this._httpWrapper.putFromApiGateWay(options);
  }

  // getSpoonacularDishByName(query: string, records: number): Observable<any> {
  //   const url = `${this.spoonacularBaseUrl}/recipes?query=${query}&numberOfRecord=${records}`;
  //   const options: IHttpRequestOptions = { url: url };
  //   options.disableNotification = true;
  //   return this._httpWrapper.getFromApiGateWay(options);
  // }

  // getSpoonacularRecipeById(id: number): Observable<any> {
  //   const url = `${this.spoonacularBaseUrl}/recipe/${id}`;
  //   const options: IHttpRequestOptions = { url: url };
  //   options.disableNotification = true;
  //   return this._httpWrapper.getFromApiGateWay(options);
  // }

  deleteDish(dishId: any): Observable<any> {
    const url = `${this.dishBaseUrl}/dish/${dishId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = false;
    return this._httpWrapper.deleteFromApiGateWay(options);
  }

  CheckDishInUpcomingOrder(dishId: any): Observable<any> {
    const url = 'o/Order/upcoming/' + dishId;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this._httpWrapper.getFromApiGateWay(options);
  }
}
