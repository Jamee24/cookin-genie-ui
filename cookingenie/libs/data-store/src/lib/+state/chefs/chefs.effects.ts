import { Injectable, inject } from '@angular/core';

import { createEffect, Actions, ofType } from '@ngrx/effects';
import { switchMap, catchError, of, map } from 'rxjs';

import { ChefsService } from '@cookingenie/utility';

import * as ChefsActions from './chefs.actions';
import * as ChefsFeature from './chefs.reducer';

@Injectable()
export class ChefsEffects {
  private actions$ = inject(Actions);
  private chefService = inject(ChefsService);

  loadChefs$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ChefsActions.loadChefs),
      switchMap(({ filters }) =>
        this.chefService.getChefs(filters).pipe(
          map(data =>
            ChefsActions.loadChefsSuccess({
              chefs: data.collection,
              pagingModel: data.pagingModel,
              nextAvailability: data.requestAvailablityDto,
              totalRecords: data.totalRecords,
            })
          ),
          catchError((error) => {
            return of(ChefsActions.loadChefsFailure({ error }));
          })
        )
      )
    )
  );

  loadFavouriteChefs$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ChefsActions.loadFavouriteChefs),
      switchMap(({ filters }) =>
        this.chefService.getFavouriteChefs(filters).pipe(
          map(data =>
            ChefsActions.loadFavouriteChefsSuccess({
              chefs: data.collection,
              pagingModel: data.pagingModel,
              nextAvailability: data.requestAvailablityDto,
              totalRecords: data.totalRecords,
            })
          ),
          catchError((error) => {
            return of(ChefsActions.loadFavouriteChefsFailure({ error }));
          })
        )
      )
    )
  );

}
