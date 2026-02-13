import { Injectable, inject } from '@angular/core';
import { createEffect, Actions, ofType } from '@ngrx/effects';
import { switchMap, of, withLatestFrom } from 'rxjs';
import * as SearchActions from './search.actions';
import * as FilterActions from '../filters/filters.actions';
import * as CartActions from '../cart/cart.actions';
import { Router } from '@angular/router';
import { LocalStorageService, Search, SessionStorageService, lsSearch } from '@cookingenie/utility';
import { initialSearchState } from './search.reducer';
import { Store, select } from '@ngrx/store';
import { selectCartState } from '../cart/cart.selectors';

@Injectable()
export class SearchEffects {
  private actions$ = inject(Actions);
  private router = inject(Router);
  private store = inject(Store);
  private localStorageService = inject(LocalStorageService);
  private sessionStorageService = inject(SessionStorageService);

  init$ = createEffect(() =>
    this.actions$.pipe(
      ofType(SearchActions.applySearch),
      withLatestFrom(this.store.pipe(select(selectCartState))),
      switchMap(([{ searchInfo, isHomePage }, cartState]) => {

        this.store.dispatch(FilterActions.clearFiltersByCategory({ categoryId: 'cuisineId' }));
        this.sessionStorageService.saveDataWithoutEncrypt(
          lsSearch,
          JSON.stringify(searchInfo)
        );

        if (isHomePage) {
          const queryParams: any = {
            zipCode: searchInfo.location.zipCode,
            date: searchInfo.date.preferredDate,
            diff: searchInfo.date.deviation
          }
          Object.keys(queryParams).forEach((key) => {
            if (!queryParams[key]) {
              delete queryParams[key];
            }
          });
          this.router.navigate(['/explore', 'chef'], { queryParams });
        }

        if (cartState.cart) {
          return of(
            FilterActions.setFilterWithSearch({
              zipCode: searchInfo.location.zipCode? [searchInfo.location.zipCode] : [],
              selectedDate: searchInfo.date.preferredDate
                ? searchInfo.date
                : null,
            }),
            SearchActions.setSearchInfo({ searchInfo })
          );
        } else {
          this.sessionStorageService.saveDataWithoutEncrypt(
            'cartZipCode',
            searchInfo.location.zipCode
          );
          this.sessionStorageService.saveDataWithoutEncrypt(
            'cartAddress',
            searchInfo.location.formattedAddress
          );
          this.sessionStorageService.saveDataWithoutEncrypt(
            'cartDate',
            searchInfo.date.preferredDate
          );

          return of(
            FilterActions.setFilterWithSearch({
              zipCode: searchInfo.location.zipCode ? [searchInfo.location.zipCode] : [],
              selectedDate: searchInfo.date.preferredDate
                ? searchInfo.date
                : null,
            }),
            SearchActions.setSearchInfo({ searchInfo }),
            CartActions.updateCartZipCode({
              zipCode: searchInfo.location.zipCode,
              address: searchInfo.location.formattedAddress,
            }),
            CartActions.updateCartSlot({
              date: searchInfo.date.preferredDate,
              time: '',
            })
          );
        }
      })
    )
  );

  initWithSession$ = createEffect(() =>
    this.actions$.pipe(
      ofType(SearchActions.initSearchWithSession),
      switchMap(() => {
        let searchInfo: Search = initialSearchState.searchInfo;
        const searchInfoStr =
          this.sessionStorageService.getDataWithoutEncrypt(lsSearch);
        if (searchInfoStr) {
          searchInfo = JSON.parse(searchInfoStr) as Search;
        }
        return of(
          FilterActions.setFilterWithSearch({
            zipCode: searchInfo.location.zipCode ? [searchInfo.location.zipCode] : [],
            selectedDate: searchInfo.date.preferredDate
              ? searchInfo.date
              : null,
          }),
          SearchActions.setSearchInfo({ searchInfo })
        );
      })
    )
  );

  clearSearch$ = createEffect(() =>
    this.actions$.pipe(
      ofType(SearchActions.clearSearch),
      switchMap(({ isHomePage }) => {
        // if (isHomePage) {
        //   this.router.navigate(['/explore', 'chef']);
        // }
        if (this.router.url.startsWith('/explore/chef?')) {
          this.router.navigate(['/explore/chef']);
        }
        return of(
          FilterActions.setFilterWithSearch({
            zipCode: [],
            selectedDate: null,
          }),
          SearchActions.setSearchInfo({
            searchInfo: initialSearchState.searchInfo,
          }),
          SearchActions.setClearSearch()
        );
      })
    )
  );
}
