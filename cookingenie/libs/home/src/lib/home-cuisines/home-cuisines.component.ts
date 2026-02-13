import { Component, Input, OnDestroy, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { initialFiltersState, selectUserId, setSelectedFilters } from '@cookingenie/data-store';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { EMPTY_GUID, deepClone } from '@cookingenie/utility';

export interface ICuisinesModel {
  actualPath: string,
  cuisineId: string,
  fileId: string,
  filePath: string,
  isDeleted: boolean,
  name: string,
  totalRecord: number
}

@Component({
  selector: 'cg-home-cuisines',
  templateUrl: './home-cuisines.component.html',
  styleUrls: ['./home-cuisines.component.scss'],
})
export class HomeCuisinesComponent implements OnInit, OnDestroy {
  @Input() data: ICuisinesModel[] = [];
  public endLimit = 12;
  userId = EMPTY_GUID;
  sub$ = new Subscription();

  constructor(private store: Store, private router: Router) {}

  ngOnInit(): void {
    this.sub$.add(
      this.store.select(selectUserId).subscribe({
        next: (userId) => {
          this.userId = userId;
        },
      })
    );
  }

  ngOnDestroy(): void {
    this.sub$.unsubscribe();
  }

  updateCuisineFilter(cuisineId: string): void {
    const selectedFilters = deepClone(
      initialFiltersState.selectedFilters
    );
    selectedFilters.cuisineId.push(cuisineId);
    selectedFilters.userId = this.userId;

    this.store.dispatch(
      setSelectedFilters({
        selectedFilters,
      })
    );

    this.router.navigate(['/explore/chef']);
  }

  viewAll(): void {
    this.endLimit = this.endLimit === 12 ? 100 : 12;
  }
}
