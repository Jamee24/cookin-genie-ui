import { Injectable } from '@angular/core';
import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
  HttpEvent,
} from '@angular/common/http';
import { Observable } from 'rxjs';
import { TokenService, TokenName } from '@cookingenie/utility';

@Injectable()
export class TokenInterceptor implements HttpInterceptor {
  private token = TokenName;
  constructor(private _cookieService: TokenService) {}

  intercept(
    req: HttpRequest<any>,
    next: HttpHandler
  ): Observable<HttpEvent<any>> {
    let token = this._cookieService.get();
    let offset = new Date().getTimezoneOffset();
    if (
      req.url.startsWith(
        'https://maps.googleapis.com/maps/api/geocode/json?latlng'
      )
    ) {
      req = req.clone({});
    } else {
      req = req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`,
          OffSet: offset.toString(),
        },
      });
    }

    return next.handle(req);
  }
}
