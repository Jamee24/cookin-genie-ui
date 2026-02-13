import { Injectable } from '@angular/core';

import { Observable, map } from 'rxjs';

import { environment as env } from '../../environments/environment';

import { HttpWrapperService, IHttpRequestOptions } from '../http-wrapper.service';
import { ApiResponse, DataModel } from '../../interfaces/api-response.type';
import { ChefSpecial, ChefSpecialDetail } from '../../interfaces/chef-special.interface';
import { Menu } from '../../interfaces/menu.interface';
import { SelectedFilters } from '../../interfaces/filter.interface';

@Injectable({
  providedIn: 'root'
})
export class MenuService {

  private menuURL = 'Dish/Explore/allmenu';
  private comboURL = 'Combo/Explore';
  private comboDetailURL = 'Combo/Comboview';

  constructor(private httpWrapper: HttpWrapperService) { }

  getMenu(filters: SelectedFilters): Observable<DataModel<Menu>> {
    const url = `${env.publicEndpoint}/${this.menuURL}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = filters;
    return this.httpWrapper.postFromApiGateWay(options).pipe(
      map((response: ApiResponse<Menu>) => response.data as DataModel<Menu>)
    );
  }

  getCombos(filters: SelectedFilters): Observable<DataModel<ChefSpecial>> {
    const url = `${env.publicEndpoint}/${this.comboURL}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = filters;
    return this.httpWrapper.postFromApiGateWay(options).pipe(
      map((response: ApiResponse<ChefSpecial>) => response.data as DataModel<ChefSpecial>)
    );
  }

  getComboDetail(comboId: string, genieId: string|null, cartId?: string): Observable<ChefSpecialDetail> {
    const url = `${env.publicEndpoint}/${this.comboDetailURL}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = {
      comboId,
      genieId
    };

    if (cartId) {
      options.body.cartId = cartId;
    }
    return this.httpWrapper.postFromApiGateWay(options).pipe(
      map((response: ApiResponse<ChefSpecialDetail>) =>
        response.data as ChefSpecialDetail
      )
    );
  }

  getOrderComboDetail(comboId: string, genieId: string, orderId?: string): Observable<ChefSpecialDetail> {
    const url = `${env.publicEndpoint}/${this.comboDetailURL}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = {
      comboId,
      genieId
    };

    if (orderId) {
      options.body.orderId = orderId;
    }
    return this.httpWrapper.postFromApiGateWay(options).pipe(
      map((response: ApiResponse<ChefSpecialDetail>) =>
        response.data as ChefSpecialDetail
      )
    );
  }
}
