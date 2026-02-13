import { Injectable, inject } from '@angular/core';
import { createEffect, Actions, ofType } from '@ngrx/effects';
import { switchMap, catchError, of, map, takeUntil } from 'rxjs';
import * as MenuActions from './menu.actions';
import * as MenuFeature from './menu.reducer';
import { MenuService } from '@cookingenie/utility';

@Injectable()
export class MenuEffects {
  private actions$ = inject(Actions);
  private menuService = inject(MenuService);

  init$ = createEffect(() =>
    this.actions$.pipe(
      ofType(MenuActions.initMenu),
      switchMap(({ filters, cartId }) => {
        const updatedFilters = Object.assign({...filters}, { cartkey: cartId || null });

        return this.menuService.getMenu(updatedFilters).pipe(
          takeUntil(
            this.actions$.pipe(
                ofType(MenuActions.cancelMenu)
            )
        ),
          map(data =>
            MenuActions.loadMenuSuccess({
              menu: data.collection,
              nextAvailability: data.requestAvailablityDto,
              totalRecords: data.totalRecords,
            })
          ),
          catchError((error) => {
            return of(MenuActions.loadMenuFailure({ error }));
          })
        )
      })
    )
  );
}
