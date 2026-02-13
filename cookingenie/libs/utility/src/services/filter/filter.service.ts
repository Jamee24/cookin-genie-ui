import { Injectable } from '@angular/core';

import { Observable, map } from 'rxjs';

import { environment as env } from '../../environments/environment';

import { HttpWrapperService, IHttpRequestOptions } from '../http-wrapper.service';
import { FilterCategory, SelectedFilters } from '../../interfaces/filter.interface';

@Injectable({
  providedIn: 'root'
})
export class FiltersService {

  filtersURL = 'Cuisine/v2/Explore/filter';

  constructor(private httpWrapper: HttpWrapperService) { }

  getSelectedFilters(filters: SelectedFilters): Observable<FilterCategory[]> {
    const url = `${env.publicEndpoint}/${this.filtersURL}`;
    const options: IHttpRequestOptions = { url: url };
    options.disableNotification = true;
    options.body = filters;
    return this.httpWrapper.postFromApiGateWay(options).pipe(
      map((response: any) => response.data as FilterCategory[])
    );
  }
}
