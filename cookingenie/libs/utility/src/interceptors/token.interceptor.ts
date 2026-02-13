/* eslint-disable @typescript-eslint/no-explicit-any */
import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler } from '@angular/common/http';
import { switchMap, timer } from 'rxjs';
import { TokenService } from '../services/token.service';

@Injectable()

export class TokenInterceptor implements HttpInterceptor {
  constructor(
    private tokenService: TokenService
  ) { }
  delayTime = 0;
  intercept(req: HttpRequest<any>, next: HttpHandler) {

    const offset = (new Date().getTimezoneOffset());
    const _timer = timer(req.url.includes("auth/token") ? 0 : this.delayTime);

    if (req.url.includes("auth/token")) {
       this.delayTime = 5000;
    }

    _timer.subscribe(res => {
      this.delayTime = 0;
    })

    return _timer.pipe(
      switchMap(() => {
        if (req.url.startsWith("https://maps.googleapis.com/maps/api/geocode/json?latlng")) {
          req = req.clone({
          });
        }
        else if (req.url.startsWith("http://api.ipstack.com/")) {
          req = req.clone({
          });
        }
        else if (req.url.startsWith("https://ipinfo.io/")) {
          req = req.clone({
          });
        }
        else {

          req = req.clone({
            setHeaders: {
              Authorization: `Bearer ${this.tokenService.get()}`,
             /* RefreshToken: this.tokenService.getRefreshToken(),*/
              OffSet: offset.toString(),
            }
          });
        }
        return next.handle(req);
      })
    )

  }


}

