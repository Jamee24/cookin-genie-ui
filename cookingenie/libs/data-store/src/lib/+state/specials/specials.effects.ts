import { Injectable, inject } from '@angular/core';
import { createEffect, Actions, ofType } from '@ngrx/effects';
import { switchMap, catchError, of, map } from 'rxjs';
import * as SpecialsActions from './specials.actions';
import * as SpecialsFeature from './specials.reducer';
import { MenuService } from '@cookingenie/utility';

@Injectable()
export class SpecialsEffects {
  private actions$ = inject(Actions);
  private menuService = inject(MenuService);

  init$ = createEffect(() =>
    this.actions$.pipe(
      ofType(SpecialsActions.initSpecials),
      switchMap(({ filters, cartId }) => {
        const updatedFilters = Object.assign({...filters}, { cartkey: cartId || undefined });
        return this.menuService.getCombos(updatedFilters).pipe(
          map(data =>
            SpecialsActions.loadSpecialsSuccess({
              specials: data.collection
            })
          ),
          catchError((error) => {
            return of(SpecialsActions.loadSpecialsFailure({ error }));
          })
        )
      })
    )
  );
}
