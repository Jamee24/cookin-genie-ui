import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import * as fromChefs from './+state/chefs/chefs.reducer';
import { ChefsEffects } from './+state/chefs/chefs.effects';
import * as fromSearch from './+state/search/search.reducer';
import { SearchEffects } from './+state/search/search.effects';
import * as fromFilters from './+state/filters/filters.reducer';
import { FiltersEffects } from './+state/filters/filters.effects';
import * as fromOrderFilters from './+state/filters/order-filter.reducer';
import * as fromMenu from './+state/menu/menu.reducer';
import { MenuEffects } from './+state/menu/menu.effects';
import * as fromSpecials from './+state/specials/specials.reducer';
import { SpecialsEffects } from './+state/specials/specials.effects';
import { HttpClientModule } from '@angular/common/http';
import * as fromAuth from './+state/auth/auth.reducer';
import { AuthEffects } from './+state/auth/auth.effects';
import * as fromUser from './+state/user/user.reducer';
import { UserEffects } from './+state/user/user.effects';
import * as fromCart from './+state/cart/cart.reducer';
import { CartEffects } from './+state/cart/cart.effects';

@NgModule({
  imports: [
    CommonModule,
    HttpClientModule,
    StoreModule.forFeature(fromChefs.CHEFS_FEATURE_KEY, fromChefs.chefsReducer),
    EffectsModule.forFeature([ChefsEffects]),
    StoreModule.forFeature(
      fromSearch.SEARCH_FEATURE_KEY,
      fromSearch.searchReducer
    ),
    EffectsModule.forFeature([SearchEffects]),
    StoreModule.forFeature(
      fromFilters.FILTERS_FEATURE_KEY,
      fromFilters.filtersReducer
    ),
    EffectsModule.forFeature([FiltersEffects]),
    StoreModule.forFeature(
      fromOrderFilters.ORDER_FILTERS_FEATURE_KEY,
      fromOrderFilters.orderfiltersReducer
    ),
    StoreModule.forFeature(fromMenu.MENU_FEATURE_KEY, fromMenu.menuReducer),
    EffectsModule.forFeature([MenuEffects]),
    StoreModule.forFeature(
      fromSpecials.SPECIALS_FEATURE_KEY,
      fromSpecials.specialsReducer
    ),
    EffectsModule.forFeature([SpecialsEffects]),
    StoreModule.forFeature(fromAuth.AUTH_FEATURE_KEY, fromAuth.authReducer),
    EffectsModule.forFeature([AuthEffects]),
    StoreModule.forFeature(fromUser.USER_FEATURE_KEY, fromUser.userReducer),
    EffectsModule.forFeature([UserEffects]),
    StoreModule.forFeature(fromCart.CART_FEATURE_KEY, fromCart.cartReducer),
    EffectsModule.forFeature([CartEffects]),
  ],
  exports: [StoreModule],
})
export class DataStoreModule {}
