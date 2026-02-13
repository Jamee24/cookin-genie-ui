/* eslint-disable @typescript-eslint/no-explicit-any */
import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders, HttpParams } from '@angular/common/http';
import { BehaviorSubject, Observable, catchError, map, throwError } from 'rxjs';
import { Router } from '@angular/router';
import { TokenService } from './token.service';
import { IdentityParam, IdentityRememberMeParam, RefreshTokenName, lszipCode } from '../config/constants';
import { environment } from '../environments/environment';
// import { ToastrService } from '@cookingenie/toastr';
import { LocalStorageService } from './storage/local-storage.service';
// import { ToastrService } from '@cookingenie/toastr';
declare let window: any;
export interface IHttpRequestOptions {
  url: string;
  headers?: HttpHeaders;
  body?: any;
  disableNotification?: boolean;
  withCredentials?: boolean;
  responseType?: any;
  reportProgress?: boolean;
  observe?: any;
  baseUrl?: string;
}

@Injectable({
  providedIn: 'root'
})
export class HttpWrapperService {

  private apiGateWayEndPoint: string;
  private apiEndpoint: string;
  SetTotalCountZero = new BehaviorSubject<any>(null);

  constructor(
    private router: Router,
    private http: HttpClient,
    // private alertService: ToastrService,
    private tokenService: TokenService,
    private localStorageService: LocalStorageService,
    // private customerAppService: CustomerAppService,
  ) {
    this.apiEndpoint = environment.apiUrl;
    this.apiGateWayEndPoint = environment.apiGateWayUrl;
  }
  private extractData(res: any, disableNotification?: boolean) {
    if (!res) return null;
    const msg = res.message || 'success';
    if (!disableNotification) {
      // this.alertService.success(msg.message);
    }
    return (res.result != null) ? res.result : res;
  }
  private handleErrorResponse(err: HttpErrorResponse): any {
    let message = 'Some error occurred';
    if (err.status == 401) {
      if (err.error === null) {
        // localStorage.removeItem("cartId");
        this.localStorageService.removeData('cartId');
        this.tokenService.setExpiry();
        // this.alertService.error("Your session has been expired 401.");
        setTimeout(() => {
          this.SetTotalCountZero.next(0);
        }, 1500);
        this.router.navigate(['/auth/login']);
        // if (sessionStorage.getItem(lszipCode) != '') {
        //   this.router.navigate(['/auth/login']);
        // } else {
        //   this.router.navigate(['/']);
        // }
        return;
      }
    } else if (err.status == 400) {
      //this.router.navigate(['pagenotfound']);
      // this.alertService.error('Something went wrong. Please try again.', 'Error');
      return throwError(() => err.error);
    } else {
      if (err && err.error && typeof err.error === "string") {
        message = err.error;
        // this.alertService.error(message);
        return;
      } else if (err && err.error && err.error?.message && typeof err.error?.message === "string") {
        message = err.error?.message;
        // this.alertService.error(message);
        return;
      } else if (err && err.error && err.error?.error && typeof err.error?.error === "string") {
        message = err.error?.error;
        // this.alertService.error(message);
        return;
      } else if (err && err.message) {
        message = err.error?.message?.message;
        // this.alertService.error(message);
        return;
      }
    }
  }

  getpdf(options: IHttpRequestOptions): Observable<any> {
    this.refreshSession();
    return this.http.get(this.apiGateWayEndPoint + options.url, options)
      .pipe(map((result: any) => {
        return this.extractData(result, options.disableNotification)
      }), catchError((err: HttpErrorResponse) => {
        return this.handleErrorResponse(err)
      }));
  }

  getFromApiGateWay(options: IHttpRequestOptions): Observable<any> {
    this.refreshSession();
    return this.http.get(this.apiGateWayEndPoint + options.url)
      .pipe(map((result) => {
        return this.extractData(result, options.disableNotification)
      }), catchError((err) => {
        return this.handleErrorResponse(err)
      }));
  }

  postFromApiGateWay(options: IHttpRequestOptions): Observable<any> {
    this.refreshSession();
    return this.http.post(this.apiGateWayEndPoint + options.url, options.body, options)
      .pipe(map((result) => {
        return this.extractData(result, options.disableNotification)
      }), catchError((err) => this.handleErrorResponse(err)));
  }

  putFromApiGateWay(options: IHttpRequestOptions): Observable<any> {
    this.refreshSession();
    return this.http.put(this.apiGateWayEndPoint + options.url, options.body, options)
      .pipe(map((result) => {
        return this.extractData(result, options.disableNotification)
      }), catchError((err) => this.handleErrorResponse(err)));
  }

  deleteFromApiGateWay(options: IHttpRequestOptions): Observable<any> {
    this.refreshSession();
    return this.http.delete(this.apiGateWayEndPoint + options.url, options)
      .pipe(map((result) => {
        return this.extractData(result, options.disableNotification)
      }), catchError((err) => this.handleErrorResponse(err)));
  }

  uploadApiGatWay(options: IHttpRequestOptions): Observable<any> {
    this.refreshSession();
    return this.http.post(this.apiGateWayEndPoint + options.url, options.body, options)
      .pipe(map((result) => {
        return this.extractData(result, options.disableNotification)
      }), catchError((err) => this.handleErrorResponse(err)));
  }

  refreshTokenAPIcall(): Observable<any> {
    this.tokenService.setRefreshHelper();
    const body = new HttpParams()
      .set('client_id', IdentityRememberMeParam.client_id)
      .set('client_secret', IdentityParam.client_secret)
      .set('grant_type', "refresh_token")
      .set('refresh_token', JSON.parse(this.localStorageService.getDataWithoutEncrypt(RefreshTokenName) as string || ''))
      // .set('refresh_token', JSON.parse(localStorage.getItem(RefreshTokenName) || ''))
    return this.http.post<any>(environment.authPath, body, {})
  }

  refreshSession() {
    try {
      if (this.tokenService.getRefreshHelper() == "" && this.localStorageService.getDataWithoutEncrypt('RememberMe') == 'true') {
        this.refreshTokenAPIcall().subscribe({
          next: (token: any) => {
            // localStorage.removeItem("CookingGenie_AuthToken");
            // localStorage.setItem("CookingGenie_AuthToken", token.access_token);
            // localStorage.setItem("RefreshToken", token.refresh_token);
            this.localStorageService.removeData('CookingGenie_AuthToken');
            this.localStorageService.saveDataWithoutEncrypt('CookingGenie_AuthToken', token.access_token);
            this.localStorageService.saveDataWithoutEncrypt('RefreshToken', token.refresh_token);
          }, error: (err: any) => {
            // localStorage.removeItem("CookingGenie_AuthToken");
            // localStorage.removeItem("cartId");
            this.localStorageService.removeData('CookingGenie_AuthToken');
            this.localStorageService.removeData('cartId');
            this.tokenService.setExpiry();
            // this.alertService.error("Your session has been expired.");
            setTimeout(() => {
              this.SetTotalCountZero.next(0);
            }, 1500)
            this.router.navigate(['/auth/login']);
          }
        });
      }
    } catch (e) { /* empty */ }
  }

}
