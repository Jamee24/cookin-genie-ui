import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SearchService {

  private showSearch$ = new Subject();
  private closeSearch$ = new Subject();
  private clearSearch$ = new Subject();
  // constructor() { }

  public setShowSearch(data: any): void {
    this.showSearch$.next(data);
  }
  public getShowSearch(): Observable<any> {
    return this.showSearch$.asObservable();
  }

  public setCloseSearch(data: any): void {
    this.closeSearch$.next(data);
  }
  public getCloseSearch(): Observable<any> {
    return this.closeSearch$.asObservable();
  }

  public setClearSearch(data: boolean): void {
    this.closeSearch$.next(data);
  }
  public getClearSearch(): Observable<any> {
    return this.closeSearch$.asObservable();
  }
}
