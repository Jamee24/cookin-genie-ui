import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Observable } from 'rxjs/internal/Observable';
import { Subject } from 'rxjs/internal/Subject';

@Injectable({
  providedIn: 'root',
})
export class SharedService {
  private emitUpdatedTipValue$ = new Subject<any>();
  private sharedTimeRangeData$ = new BehaviorSubject<any>(null);

  // ADD/UPDATE TIP VALUE
  public setTipValue(data: any): void {
    this.emitUpdatedTipValue$.next(data);
  }
  public getTipValue(): Observable<any> {
    return this.emitUpdatedTipValue$.asObservable();
  }

  // TIME RANGE DATA SHARED
  public setTimeRange(data: any): void {
    this.sharedTimeRangeData$.next(data);
  }
  public getTimeRange(): Observable<any> {
    return this.sharedTimeRangeData$.asObservable();
  }
}
