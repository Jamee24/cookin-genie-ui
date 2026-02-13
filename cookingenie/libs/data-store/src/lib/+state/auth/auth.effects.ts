/* eslint-disable @typescript-eslint/no-explicit-any */
import { Router } from '@angular/router';
import { Injectable } from '@angular/core';
import { createEffect, Actions, ofType } from '@ngrx/effects';
import { switchMap, catchError, tap, map, throwError, Observable, mergeMap } from 'rxjs';
import * as AuthActions from './auth.actions';
import { Store } from '@ngrx/store';
import { environment } from '@env/environment';
import { AuthService, EMPTY_GUID, HomeService, IdentityParam, LocalStorageService, SessionStorageService, TokenService } from '@cookingenie/utility';
import { HttpErrorResponse, HttpParams } from '@angular/common/http';
import * as UserActions from '../user/user.actions';
import * as CartActions from '../cart/cart.actions';
import { ToastrService } from '@cookingenie/toastr';
import { clearSearch } from '../search/search.actions';
import { SpinnerService } from '@cookingenie/ui/spinner';
import * as Sentry from "@sentry/angular-ivy";
import { updateUserIdInFilters } from '../filters/filters.actions';
import { CookieService } from 'ngx-cookie-service';

@Injectable()
export class AuthEffects {

  constructor(
    private actions$: Actions,
    private authService: AuthService,
    private tokenService: TokenService,
    private router: Router,
    private store$: Store,
    private alertService: ToastrService,
    private localStorageService: LocalStorageService,
    private sessionStorageService: SessionStorageService,
    private spinnerService: SpinnerService,
    private toasterService: ToastrService,
    private cookieService: CookieService,
    private homeService: HomeService,
  ) { }

  // init$ = createEffect(() =>
  //   this.actions$.pipe(
  //     ofType(AuthActions.initAuth),
  //     switchMap((action) => this.authService.authrization(environment.authPath, action).pipe(
  //       tap(tokens => {
  //         this.tokenService.set(res.access_token, res.refresh_token, this.loginForm.value.rememberMe);
  //         this.tokenService.setRefreshHelper();
  //       })
  //     ))),
  //   catchError((error) => {
  //     console.error('Error', error);
  //     return of(AuthActions.loadAuthFailure({ error }));
  //   })
  // )
  // );

  init$ = createEffect(() => this.actions$.pipe(
    ofType(AuthActions.initAuth),
    tap(() => this.localStorageService.removeData('usersignup')),
    switchMap(action => this.authService.authrization(environment.authPath, action.params).pipe(
      tap(res => {
        this.tokenService.set(res.access_token, res.refresh_token, false);
      }),
      map(auth => AuthActions.loadAuthSuccess({ auth })),
      map((result: any) => {
        const identityModel = {
          AccessToken: result.auth.access_token,
          RefreshToken: result.auth.refresh_token,
          DeviceKey: null,
          RequireHubSpotUpdate: false
        };
        const hubSpotId = this.localStorageService.getDataWithoutEncrypt('HubspotUserCreated');
        if (hubSpotId) {
          identityModel.RequireHubSpotUpdate = true;
        }
        return UserActions.GetIdentity({ params: identityModel });
      }),
      catchError(error => this.handleError(error))
    ))
  ));


  // init$ = createEffect(() => this.actions$.pipe(
  //   ofType(AuthActions.initAuth),
  //   exhaustMap(action => this.authService.authrization(environment.authPath, action.params).pipe(
  //     map(response => AuthActions.loadAuthSuccess(response)),
  //     catchError((error: any) => of(AuthActions.loadAuthFailure(error)))
  //   ))
  // ));

  signUp$ = createEffect(() => this.actions$.pipe(
    ofType(AuthActions.SignUp),
    mergeMap(action => this.authService.registerNewUser(action.params).pipe(
      tap(result => {
        if (result.data) {
          // this.alertService.success("Account has been created successfully");
          this.alertService.success('Account has been created successfully');
          // const signupDate = localStorage.getItem("usersignup") ? localStorage.getItem("usersignup") : "";
          const signupData = this.localStorageService.getDataWithoutEncrypt("usersignup") as string;
          const user = JSON.parse(signupData ? signupData : "");
          const body = new HttpParams()
            .set('username', user.email ? user.email : user.mobileNumber)
            .set('password', user.password)
            .set('roleId', "3")
            .set('client_id', IdentityParam.client_id)
            .set('grant_type', IdentityParam.grant_type)
            .set('scope', IdentityParam.scope)
            .set('client_secret', IdentityParam.client_secret);
          this.store$.dispatch(AuthActions.initAuth({ params: body.toString() }));
          this.createHubSpotUser(user.email);
        } else {
          this.spinnerService.hideSpinner();
          this.alertService.success(result.message.message);
        }
      }),
      catchError(error => this.handleError(error))
    ))
  ), { dispatch: false });


  logOut$ = createEffect(() => this.actions$.pipe(
    ofType(AuthActions.LogOut),
    mergeMap(action => this.authService.logout().pipe(
      tap(result => {
        if (result.data) {
          // localStorage.clear();
          // sessionStorage.clear();
          this.localStorageService.clearData(); // TODO
          this.sessionStorageService.clearData(); // TODO
          this.tokenService.setExpiry();
          this.store$.dispatch(clearSearch({ isHomePage: false }));
          this.store$.dispatch(UserActions.ResetUser());
          this.store$.dispatch(CartActions.loadCartSuccess({
            cart: null,
            zipCode: '',
            address: '',
            slot: {
              date: '',
              time: ''
            }
          }));
          this.store$.dispatch(updateUserIdInFilters({ userId: EMPTY_GUID }));
          Sentry.configureScope(scope => scope.setUser(null));
          this.router.navigate(['/']);
          this.alertService.success('Logout successfully.');
          this.spinnerService.hideSpinner();
        }
      }),
      catchError(error => this.handleError(error))
    ))
  ), { dispatch: false });


  private handleError(err: HttpErrorResponse): Observable<any> {
    if (err.error?.error_description) {
      this.toasterService.error(err.error.error_description);
    }
    this.spinnerService.hideSpinner();
    return throwError(() => err);
  }

  private createHubSpotUser(email: string) {
    const dataParams = this.cookieService.get("dataParams") ? JSON.parse(this.cookieService.get("dataParams")) : null;
    if (!dataParams) {
      const model = {
        utmMedium: 'direct',
        email: email,
        utmSource: 'direct'
      };
      this.homeService.CreateHubSpotUser(model).subscribe(() => {
        // this.cookieService.delete('dataParams');
      })
    }
  }
}
