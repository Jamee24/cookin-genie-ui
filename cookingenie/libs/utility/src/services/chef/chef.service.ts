import { Injectable } from '@angular/core';

import { Observable, map } from 'rxjs';

import { environment as env } from '../../environments/environment';
import { ApiResponse, DataModel } from '../../interfaces/api-response.type';
import { Genie, GenieAvailabilityPayload, GenieMenuPayload, GenieReview, GenieTimeSlotsPayload } from '../../interfaces/genie.type';
import { CalendarAvailability, TimeSlot } from '../../interfaces/calendar.type';
import { HttpWrapperService, IHttpRequestOptions } from '../http-wrapper.service';
import { ChefSpecial, ChefSpecialDetail } from '../../interfaces/chef-special.interface';
import { PagingModel } from '../../interfaces/paging.interface';
import { FavouriteChefFilters, SelectedFilters } from '../../interfaces/filter.interface';
import { Chef, FavouriteChef } from '../../interfaces/chef.interface';
import { Menu } from '../../interfaces/menu.interface';
import { MealPrep} from '../../interfaces/meal-prep-interface';
import { TokenService } from '../token.service';

@Injectable({
  providedIn: 'root'
})
export class ChefsService {

  private publicGenieURL = 'gp/Genie'
  private exploreChefURL = 'Genie/v2/explore/chefs';
  private genieAvailabilityURL = 'GenieProfile/available/dates';
  private genieProfilePublicURL = 'gp/GenieProfile/details';
  private genieProfilePrivateURL = 'g/GenieProfile/details'
  private genieSpecialsURL = 'GenieProfile/chef/specials';
  private genieDishesURL = 'GenieProfile/dishes';
  private genieReviewsURL = 'Review/GenieReviewListByCustomer';
  private genieTimeSlotsURL = 'GenieProfile/available/timeSlots';
  private comboDetailURL = 'Combo/Comboview';
  private genieMealPrepsUrl = 'gp/MealPrep/list';
  private genieFavourite = 'gp/Genie/favourite';
  private allFavouriteChefs ='gp/Genie/explore/chefs/favourites'
  // private genieDatesURL = 'Checkout/dates';

  constructor(
    private httpWrapper: HttpWrapperService,
    private tokenService: TokenService
  ) { }

  getChefs(filters: SelectedFilters): Observable<DataModel<Chef>> {
    const url = `${env.publicEndpoint}/${this.exploreChefURL}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = filters;
    return this.httpWrapper.postFromApiGateWay(options).pipe(
      map((response: ApiResponse<Chef>) => response.data as DataModel<Chef>)
    );
  }

  getGenieAvailability(payload: GenieAvailabilityPayload): Observable<CalendarAvailability[]> {
    const url = `${env.publicEndpoint}/${this.genieAvailabilityURL}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = payload;
    return this.httpWrapper.postFromApiGateWay(options).pipe(
      map((response: ApiResponse<CalendarAvailability>) => response.data as CalendarAvailability[])
    );
  }

  // getGenieCheckoutAvailabilities(payload: GenieAvailabilityPayload): Observable<TimeSlot[]> {
  //   const url = `${env.publicEndpoint}/Schedule/${payload.genieId}/Checkout/dates`;
  //   const options: IHttpRequestOptions = { url: url };
  //   options.disableNotification = true;
  //   options.body = payload;
  //   return this.httpWrapper.postFromApiGateWay(options).pipe(
  //     map((response: ApiResponse<CalendarAvailability>) => response.data as CalendarAvailability[])
  //   );
  // }
  getGenieAvailableDate(data: any, genieId: string) {
    const url = `g/Schedule/${genieId}/checkout/dates`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = data;
    return this.httpWrapper.postFromApiGateWay(options);
  }

  getGenieTimeSlots(payload: GenieTimeSlotsPayload): Observable<TimeSlot[]> {
    const url = `${env.publicEndpoint}/${this.genieTimeSlotsURL}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = payload;
    return this.httpWrapper.postFromApiGateWay(options).pipe(
      map((response: ApiResponse<TimeSlot>) => response.data as TimeSlot[])
    );
  }

  getGenieProfile(id: string | null, genieName?: string): Observable<Genie> {
    const isLoggedIn = this.tokenService.getLoggedInExists();
    let url = isLoggedIn?  `${this.genieProfilePrivateURL}` : `${this.genieProfilePublicURL}`;
    if (id) {
      url += `/${id}`;
    } else if (genieName) {
      url += `/name/${genieName}`;
    }
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper.getFromApiGateWay(options).pipe(
      map((response: ApiResponse<Genie>) => response.data as Genie)
    );
  }

  getGenieCombos(payload: GenieMenuPayload): Observable<ChefSpecial[]> {
    const url = `${env.publicEndpoint}/${this.genieSpecialsURL}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = payload;
    return this.httpWrapper.postFromApiGateWay(options).pipe(
      map((response: any) =>
        response.data.collection as ChefSpecial[]
      )
    );
  }

  getGenieDishes(payload: GenieMenuPayload): Observable<[Menu[], number]> {
    const url = `${env.publicEndpoint}/${this.genieDishesURL}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = payload;
    return this.httpWrapper.postFromApiGateWay(options).pipe(
      map((response: any) =>
        [response.data.collection as Menu[], response.data.totalCount as number]
      )
    );
  }

  getGenieReviews(genieId: string, page: number, perPage: number): Observable<[GenieReview[], number, PagingModel]> {
    const url = `op/${this.genieReviewsURL}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = {
      genieId,
      page,
      perPage
    };
    return this.httpWrapper.postFromApiGateWay(options).pipe(
      map((response: ApiResponse<GenieReview>) => {
        if (response.data) {
          const data = response.data as DataModel<GenieReview>;
          return [data.collection, data.totalRecords, data.pagingModel];
        }
        return [[], 0, { currentPage: 1, pageSize: 5, totalRecords: 0}];
      })
    );
  }

  getGenieServiceStyles(genieId: any): Observable<any> {
    const url = `gp/Genie/GetServiceStyle/${genieId}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper.getFromApiGateWay(options)
  }

  checkGenieCoverageArea(genieId: string, zipCode: string) {
    const url = `${this.publicGenieURL}/${genieId}/Validate/${zipCode}/CoverageArea`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    return this.httpWrapper.getFromApiGateWay(options)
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

  getChefsTimeSlots(payload: any): Observable<TimeSlot[]> {
    const url = `${env.publicEndpoint}/Schedule/Checkout/timeSlot`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = payload;
    return this.httpWrapper.postFromApiGateWay(options).pipe(
      map((response: ApiResponse<TimeSlot>) => response.data as TimeSlot[])
    );
  }

  getMealPrepListByGenieId(payload: any): Observable<MealPrep[]> {
    const url = this.genieMealPrepsUrl;
    const options: IHttpRequestOptions = { url: url };
    options.body = payload;
    options.disableNotification = true;
    // return this.httpWrapper.postFromApiGateWay(options);
    return this.httpWrapper.postFromApiGateWay(options).pipe(
      map((response: ApiResponse<MealPrep>) =>
        response.data as MealPrep[]
      )
    );
  }

  AddFavouriteChef(payload: FavouriteChef): Observable<boolean> {
    const url = this.genieFavourite;
    const options: IHttpRequestOptions = { url: url };
    options.body = payload;
    options.disableNotification = true;
    return this.httpWrapper.postFromApiGateWay(options).pipe(
      map((response: ApiResponse<boolean>) =>
        response.data as boolean
      )
    );
  }

  RemoveFavouriteChef(payload: FavouriteChef): Observable<boolean> {
    const url = this.genieFavourite;
    const options: IHttpRequestOptions = { url: url };
    options.body = payload;
    options.disableNotification = true;
    return this.httpWrapper.deleteFromApiGateWay(options).pipe(
      map((response: ApiResponse<boolean>) =>
        response.data as boolean
      )
    );
  }

  getFavouriteChefs(payload: FavouriteChefFilters): Observable<any> {
    const url = this.allFavouriteChefs;
    const options: IHttpRequestOptions = { url: url };
    options.body = payload;
    options.disableNotification = true;
    return this.httpWrapper.postFromApiGateWay(options).pipe(
      map((response: ApiResponse<any>) =>
        response.data as any
      )
    );
  }
}
