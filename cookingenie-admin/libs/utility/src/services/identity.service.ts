import { Observable, throwError } from 'rxjs';
import { Injectable } from '@angular/core';
import { AdminAuthService } from './auth/admin-auth.service';
import { WindowRef } from './window.client.service';
import { catchError, map } from 'rxjs/operators';
import { HttpErrorResponse } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class IdentityService {
  constructor(private adminAuthService: AdminAuthService) {}

  get(data: any): Observable<any> {
    return this.adminAuthService.identity(data).pipe(
      map((res) => {
        WindowRef.identity = res;
      }),
      catchError((err) => this.handleError(err.json().error))
    );
  }

  clear() {
    WindowRef.identity = null;
  }

  private handleError(err: HttpErrorResponse): Observable<any> {
    return throwError(() => err);
  }
}
