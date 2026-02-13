/* eslint-disable @typescript-eslint/no-explicit-any */
import { Injectable, inject } from '@angular/core';
import { createEffect, Actions, ofType } from '@ngrx/effects';
import { switchMap, catchError, of, tap, map, throwError, Observable, mergeMap } from 'rxjs';
import * as UserActions from './user.actions';
import * as FilterActions from './../filters/filters.actions';
import * as UserFeature from './user.reducer';
import { HttpErrorResponse } from '@angular/common/http';
import * as CryptoJS from 'crypto-js';
import { AuthService, CartService, EncryptKey, LocalStorageService, RoleTypes, TokenService, UserService } from '@cookingenie/utility';
import { UserEntity } from './user.models';
import { Store } from '@ngrx/store';
import { NIL as NIL_UUID } from 'uuid';
import { Router } from '@angular/router';
import { SpinnerService } from '@cookingenie/ui/spinner';
import * as Sentry from "@sentry/angular-ivy";
import { getCart } from '../cart/cart.actions';

@Injectable()
export class UserEffects {
  private actions$ = inject(Actions);
  private localStorageService = inject(LocalStorageService);

  constructor(
    private authService: AuthService,
    private userService: UserService,
    private tokenService: TokenService,
    private cartService: CartService,
    private router: Router,
    private store$: Store,
    private spinnerService: SpinnerService,
  ) { }

  getIdentity$ = createEffect(() => this.actions$.pipe(
    ofType(UserActions.GetIdentity),
    switchMap(action => this.authService.identity(action.params).pipe(
      tap(res => {
        this.store$.dispatch(UserActions.SetUser({ user: res.data }));
        this.store$.dispatch(FilterActions.updateUserIdInFilters({ userId: res.data.userId }));
      }),
      map((res) => {
        this.store$.dispatch(UserActions.GetProfile({ params: res.data.userId }));
      }),
      catchError(error => this.handleError(error))
    ))
  ), { dispatch: false });

  getProfile$ = createEffect(() => this.actions$.pipe(
    ofType(UserActions.GetProfile),
    switchMap(action => this.userService.getUserprofile(action.params).pipe(
      tap(res => {
        this.store$.dispatch(UserActions.SetUser({ user: res.data }));
      }),
      map(() => {
        // UserActions.GetProfile()
      }),
      catchError(error => this.handleError(error))
    ))
  ), { dispatch: false });

  setProfile$ = createEffect(() => this.actions$.pipe(
    ofType(UserActions.SetUser),
    tap(action => {
      const customerCartId = this.localStorageService.getDataWithoutEncrypt("cartId");
      const data = action.user;
      let fullName = '';
      if (data?.fullName) {
        fullName = data?.fullName;
      } else {
        fullName = data?.customerName
      }
      const userDataObject = {
        firstName: data?.firstName,
        lastName: data?.lastName,
        fullName: fullName,
        userId: data?.userId,
        roleName: data?.roleName,
        email: data?.email,
        phone: data?.phone,
        filePath: data?.filePath,
        referralCode: data?.referralCode,
      }
      this.tokenService.SetLoggedInDetail(userDataObject);
      this.tokenService.saveUserAvatar(userDataObject.filePath ? userDataObject.filePath : 'default');

      if (customerCartId) {
        const basket = {
          CustomerId: data.userId,
          CartId: customerCartId as string,
          CustomerName: fullName,
          Email: data.email,
          PhoneNumber: data.phone,
        };
        this.authService.updateCustomerInfo(basket).subscribe(() => {
          this.store$.dispatch(UserActions.loadUserSuccess({ user: action.user }));
          this.store$.dispatch(getCart({ cartId: customerCartId }));
        });
      } else {
        this.authService.getCartDetailByUser().subscribe((result: any) => {
          if (result.data != NIL_UUID) {
            this.localStorageService.saveDataWithoutEncrypt("cartId", result.data);
            this.store$.dispatch(UserActions.loadUserSuccess({ user: action.user }));
            this.store$.dispatch(getCart({ cartId: result.data }));
          } else {
            this.store$.dispatch(UserActions.loadUserSuccess({ user: action.user }))
          }
        });
      }
    })
  ), { dispatch: false });

  loadUserSuccess$ = createEffect(() => this.actions$.pipe(
    ofType(UserActions.loadUserSuccess),
    tap(action => {
      const userData = action.user;
      if (userData?.userId) {
        Sentry.setUser({ username: userData.fullName, id: userData.userId });
      }
      if (userData.isGeneratedPassword == true) {
        this.router.navigate(['/auth/force-change-password/', userData.userId]);
      }
      if (this.localStorageService.getData("tipnavigation")) {
        this.router.navigate([this.localStorageService.getData("tipnavigation")]);
        this.localStorageService.removeData("tipnavigation");
        return;
      } if (this.authService.redirectUrl) {
        this.router.navigate([this.authService.redirectUrl]);
        this.authService.redirectUrl = '';
      } else {
        const url = this.router.url;
        if (url.includes('/auth/')) {
          this.router.navigate(['']);
        }
      }
      this.spinnerService.hideSpinner();
    })
  ), { dispatch: false });

  private handleError(err: HttpErrorResponse): Observable<any> {
    return throwError(() => err);
  }
}
