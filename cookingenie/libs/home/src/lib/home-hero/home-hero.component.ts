import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { clearSearch, initialFiltersState, selectUserId, setSelectedFilters } from '@cookingenie/data-store';
import { EMPTY_GUID, SharedService } from '@cookingenie/utility';
import { Store } from '@ngrx/store';
import { Subscription } from 'rxjs';

@Component({
  selector: 'cg-home-hero',
  templateUrl: './home-hero.component.html',
  styleUrls: ['./home-hero.component.scss'],
})
export class HomeHeroComponent implements OnInit, OnDestroy {

  userId = EMPTY_GUID;
  public isInIframe = false;
  sub$ = new Subscription();

  constructor(private store: Store, private router: Router, private sharedService: SharedService) { }

  ngOnInit(): void {
    this.sub$.add(
      this.sharedService.getDetectIframe$.subscribe(res => this.isInIframe = res)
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

  clearSearchFilters(): void {
    if (!this.isInIframe) {
      this.store.dispatch(clearSearch({ isHomePage: false }));
      this.store.dispatch(setSelectedFilters({
        selectedFilters: {
          ...initialFiltersState.selectedFilters,
          userId: this.userId
        }
      }));
    }
    this.router.navigate(['/explore/chef']);
  }
}
