import { Injectable, inject } from '@angular/core';
import { createEffect, Actions, ofType } from '@ngrx/effects';
import { switchMap, catchError, of, withLatestFrom } from 'rxjs';

import { FilterCategory, FiltersService, deepClone } from '@cookingenie/utility';

import * as FiltersActions from './filters.actions';
import * as FiltersFeature from './filters.reducer';
import { Store, select } from '@ngrx/store';
import { selectUserData } from '../user/user.selectors';

@Injectable()
export class FiltersEffects {
  private actions$ = inject(Actions);
  private filtersService$ = inject(FiltersService);
  private store = inject(Store);

  init$ = createEffect(() =>
    this.actions$.pipe(
      ofType(FiltersActions.initFilters),
      withLatestFrom(this.store.pipe(select(selectUserData))),
      switchMap(([{selectedFilters}, user]) => {
        const filters = deepClone(selectedFilters || FiltersFeature.initialFiltersState.selectedFilters);
        // Send UserId in filters if user is loggedIn
        if (user) {
          filters.userId = user.userId;
        }

        return this.filtersService$.getSelectedFilters(filters).pipe(
          switchMap((filters: FilterCategory[]) => {

            filters.forEach((ca) => {
              ca.show = ca.id === 'cuisineId' || (selectedFilters && selectedFilters[ca.id].length);
            });

            filters.sort((a, b) => {
              if (a.id === 'cuisineId') {
                return -1;
              }
              if (b.id === 'cuisineId') {
                return 1;
              }
              return 0;
            });

            return of(FiltersActions.loadFiltersSuccess({ filters }));
          }),
          catchError((error) => {
            return of(FiltersActions.loadFiltersFailure({ error }));
          })
        )
      })
    )
  );
}
