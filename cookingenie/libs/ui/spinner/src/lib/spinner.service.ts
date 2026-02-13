import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SpinnerService {

  private spinnerVisible$ = new Subject<boolean>();

  // constructor() { }

  public showSpinner(): void {
    this.spinnerVisible$.next(true);
  }

  public hideSpinner(): void {
    this.spinnerVisible$.next(false);
  }

  public getSpinerState(): Observable<boolean> {
    return this.spinnerVisible$.asObservable();
  }
}
