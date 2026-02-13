import { Store } from '@ngrx/store';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NoFavouriteChefsComponent } from '../no-favourite-chefs/no-favourite-chefs.component';
import { Observable, Subscription, timer } from 'rxjs';
import { Chef, ChefsService, EMPTY_GUID, getFormattedGenieName } from '@cookingenie/utility';
import { initialFiltersState, loadChefs, loadFavouriteChefs, selectAllChefs, selectFavouriteChefsLoaded, selectMenuLoaded, selectUserId, setSelectedFilters } from '@cookingenie/data-store';
import { ChefCardComponent } from '@cookingenie/card';
import { Router } from '@angular/router';
import { ToastrService } from '@cookingenie/toastr';
import { SkeletonLoaderComponent } from '@cookingenie/skeleton-loader';

@Component({
  selector: 'cg-favourite-chefs',
  standalone: true,
  imports: [CommonModule, NoFavouriteChefsComponent, ChefCardComponent, SkeletonLoaderComponent],
  templateUrl: './favourite-chefs.component.html',
  styleUrls: ['./favourite-chefs.component.scss'],
})
export class FavouriteChefsComponent implements OnInit, OnDestroy {

  public chefList: Chef[] = [];
  public isLoaded$ = false;
  private sub$ = new Subscription();
  private userId = EMPTY_GUID;

  constructor(
    private store: Store,
    private router: Router,
    private chefService: ChefsService,
    private toastrService: ToastrService,
  ) { }

  ngOnInit(): void {
    this.sub$.add(
      this.store.select(selectUserId).subscribe({
        next: userId => {
          this.userId = userId;
          if (this.userId) {
            this.getFavouriteChefs();
          }
        }
      })
    );
  }

  getFavouriteChefs(): void {
    const payload = {
      categoryId: [],
      cuisineId: [],
      genieId: [],
      tagId: [],
      serviceId: [],
      fromPage: 0,
      selectedDate: null,
      portion: null,
      zipCode: "",
      userId: this.userId
    }
    this.store.dispatch(loadFavouriteChefs({ filters: payload }));
    this.sub$.add(
      this.store.select(selectAllChefs).subscribe((data) => {
        if (data) {
          this.chefList = data;
        }
        timer(2000).subscribe(() => this.isLoaded$ = true);
      })
    );
  }

  onChefSelection(chef: Chef): void {
    const link = this.router.serializeUrl(this.router.createUrlTree([`/genie/${getFormattedGenieName(chef.genieName)}/${chef.genieId}`]));
    this.router.navigate([link]);
  }

  handleChefFavourite(chef: Chef): void {
    const payload = {
      genieId: chef.genieId,
      customerId: this.userId
    }
    this.sub$.add(
      this.chefService.RemoveFavouriteChef(payload).subscribe(res => {
        if (res) {
          this.modifyData(chef);
          this.toastrService.success(chef.genieName + ' removed from your favorite list.');
        }
      })
    );
  }

  modifyData(chef: Chef) {
    if (this.chefList) {
      const chefs = [...this.chefList];
      const updatedData = chefs.filter(item => item.genieId !== chef.genieId);
      this.chefList = [...updatedData];
    }
  }

  ngOnDestroy(): void {
    this.sub$.unsubscribe();
  }
}
