import { Component, OnDestroy, OnInit } from '@angular/core';
import { HomeService } from '../services/home.service';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { clearSearch, initialFiltersState, selectSearchInfo, selectUserId, setSelectedFilters } from '@cookingenie/data-store';
import { EMPTY_GUID, Search, getFormattedGenieName } from '@cookingenie/utility';
import { Subscription } from 'rxjs';

export interface WonderfulChefs {
  genieId: string,
  genieName: string,
  genieAliasName: string,
  genieImagePath: null | undefined | string,
  rating: number,
  completedOrders: number,
  nextAvailability: string,
  minimumOrderValue: number,
  city: null | undefined | string,
  totalDishes: number,
  cuisine: []
}

@Component({
  selector: 'cg-home-wonderful-chefs',
  templateUrl: './home-wonderful-chefs.component.html',
  styleUrls: ['./home-wonderful-chefs.component.scss'],
})
export class HomeWonderfulChefsComponent implements OnInit, OnDestroy {

  private payload = {
    zipCode: "",
    latitude: 0,
    longitude: 0,
    genieCount: 4
  }
  public chefs: WonderfulChefs[] = [];
  searchInfo!: Search;
  userId = EMPTY_GUID;
  sub$ = new Subscription();

  constructor(
    private homeService: HomeService,
    private router: Router,
    private store: Store,
  ) { }

  ngOnInit(): void {
    this.sub$.add(
      this.store.select(selectSearchInfo).subscribe((search) => {
        if (search && search.location.latitude && search.location.longitude) {
          this.payload.latitude = search.location.latitude
          this.payload.longitude = search.location.longitude
          this.payload.zipCode = search.location.zipCode
        }
        this.getWonderfulChefs();
      })
    );

    this.sub$.add(
      this.store.select(selectUserId).subscribe({
        next: userId => {
          this.userId = userId;
        }
      })
    );
  }

  ngOnDestroy(): void {
    this.sub$.unsubscribe();
  }

  getWonderfulChefs(): void {
    this.homeService.GetWonderfulChefs(this.payload).subscribe(res => {
      if (res && res.data) {
        this.chefs = res.data.collection
      }
    })
  }

  goToChefDetail(genieId: string, genieName: string): void {
    this.router.navigate(['/genie', getFormattedGenieName(genieName), genieId]);
  }

  clearSearchFilters(): void {
    this.store.dispatch(clearSearch({ isHomePage: false }));
    this.store.dispatch(setSelectedFilters({
      selectedFilters: {...initialFiltersState.selectedFilters, userId: this.userId}
    }));
    this.router.navigate(['/explore/chef']);
  }
}
