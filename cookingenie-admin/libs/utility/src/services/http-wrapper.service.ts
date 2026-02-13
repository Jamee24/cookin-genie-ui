import { Injectable } from '@angular/core';
import {
  HttpClient,
  HttpHeaders,
  HttpErrorResponse,
} from '@angular/common/http';
import { ToastrService } from 'ngx-toastr';
import { Observable, throwError } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { environment as env } from '../environments/environment';
import { EncryptKey } from '../config/global.config';
import { Router } from '@angular/router';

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
  providedIn: 'root',
})
export class HttpWrapperService {
  apiEndpoint: string;
  apiGateWayEndPoint: string;
  roleName: any;
  encryptKey = EncryptKey;

  constructor(
    private _router: Router,
    private _http: HttpClient,
    private _alertService: ToastrService
  ) {
    this.apiEndpoint = env.apiUrl;
    this.apiGateWayEndPoint = env.apiGateWayUrl;
  }

  private extractData(res: any, disableNotification?: boolean) {
    if (!res) return null;
    const msg = res.message || 'success';
    // if (!disableNotification) this._alertService.success(msg.message);
    return res.result != null ? res.result : res;
  }

  private handleErrorResponse(err: HttpErrorResponse): any {
    let message = 'Some error occurred';
    if (err.status == 401) {
      localStorage.clear();
      this._router.navigate(['/login']);
    } else if (err.status == 400) {
      //this.router.navigate(['pagenotfound']);
      // this.alertService.error('Something went wrong. Please try again.', 'Error');
      return throwError(() => err.error);
    } else {
      if (err && err.error && typeof err.error === 'string') {
        message = err.error;
        this._alertService.error(message);
        return;
      } else if (
        err &&
        err.error &&
        err.error.message &&
        typeof err.error.message === 'string'
      ) {
        message = err.error.message;
        this._alertService.error(message);
        return;
      } else if (
        err &&
        err.error &&
        err.error.error &&
        typeof err.error.error === 'string'
      ) {
        message = err.error.error;
        this._alertService.error(message);
        return;
      } else if (err && err.message) {
        message = err.error.message.message;
        this._alertService.error(message);
        //this._router.navigate(['staticErrorPage']);
        return;
      }
    }
  }

  get(options: IHttpRequestOptions): Observable<any> {
    return this._http.get(this.apiEndpoint + options.url).pipe(
      map((result) => {
        return this.extractData(result, options.disableNotification);
      }),
      catchError((err: any) => {
        return this.handleErrorResponse(err);
      })
    );
  }

  getFromApiGateWay(options: IHttpRequestOptions): Observable<any> {
    return this._http.get(this.apiGateWayEndPoint + options.url).pipe(
      map((result) => {
        return this.extractData(result, options.disableNotification);
      }),
      catchError((err) => {
        return this.handleErrorResponse(err);
      })
    );
  }

  getFileFromApiGateWay(options: IHttpRequestOptions): Observable<any> {
    return this._http
      .get(this.apiGateWayEndPoint + options.url, { responseType: 'blob' })
      .pipe(
        map((result) => {
          return this.extractData(result, options.disableNotification);
        }),
        catchError((err) => {
          return this.handleErrorResponse(err);
        })
      );
  }

  post(options: IHttpRequestOptions): Observable<any> {
    return this._http
      .post(this.apiEndpoint + options.url, options.body, options)
      .pipe(
        map((result) => this.extractData(result, options.disableNotification)),
        catchError((err) => this.handleErrorResponse(err))
      );
  }

  postFromApiGateWay(options: IHttpRequestOptions): Observable<any> {
    return this._http
      .post(this.apiGateWayEndPoint + options.url, options.body, options)
      .pipe(
        map((result) => this.extractData(result, options.disableNotification)),
        catchError((err) => this.handleErrorResponse(err))
      );
  }

  put(options: IHttpRequestOptions): Observable<any> {
    return this._http
      .put(this.apiEndpoint + options.url, options.body, options)
      .pipe(
        map((result) => this.extractData(result, options.disableNotification)),
        catchError((err) => this.handleErrorResponse(err))
      );
  }

  putFromApiGateWay(options: IHttpRequestOptions): Observable<any> {
    return this._http
      .put(this.apiGateWayEndPoint + options.url, options.body, options)
      .pipe(
        map((result) => this.extractData(result, options.disableNotification)),
        catchError((err) => this.handleErrorResponse(err))
      );
  }

  delete(options: IHttpRequestOptions): Observable<any> {
    return this._http.delete(this.apiEndpoint + options.url, options).pipe(
      map((result) => this.extractData(result, options.disableNotification)),
      catchError((err) => this.handleErrorResponse(err))
    );
  }

  deleteFromApiGateWay(options: IHttpRequestOptions): Observable<any> {
    return this._http
      .delete(this.apiGateWayEndPoint + options.url, options)
      .pipe(
        map((result) => this.extractData(result, options.disableNotification)),
        catchError((err) => this.handleErrorResponse(err))
      );
  }

  upload(options: any): Observable<any> {
    return this._http
      .post(this.apiEndpoint + options.url, options.body, options)
      .pipe(
        map((result) => this.extractData(result, options.disableNotification)),
        catchError((err) => this.handleErrorResponse(err))
      );
  }

  uploadApiGatWay(options: any): Observable<any> {
    return this._http
      .post(this.apiGateWayEndPoint + options.url, options.body, options)
      .pipe(
        map((result) => this.extractData(result, options.disableNotification)),
        catchError((err) => this.handleErrorResponse(err))
      );
  }
}
