import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Observable } from 'rxjs/internal/Observable';
import { Subject } from 'rxjs/internal/Subject';

@Injectable({
  providedIn: 'root'
})
export class SharedService {

  private sharedUserInfo$ = new Subject<any>();
  public shareUserDate$ = new BehaviorSubject<any>(null);
  private sharedStatsData$ = new Subject<any>();
  private emitHeaderLocationChange$ = new Subject<any>();
  private emitCartSummaryUpdate$ = new Subject<any>();
  private emitCartDataUpdate$ = new Subject<any>();
  private emitExploreFilterUpdate$ = new Subject<any>();
  private emitUpdatedTipValue$ = new Subject<any>();
  private emitCustomToaster$ = new Subject<any>();
  private refershServiceStyle$ = new Subject<any>();

  private previousUrl: BehaviorSubject<string> = new BehaviorSubject<string>('');
  public previousUrl$: Observable<string> = this.previousUrl.asObservable();

  private setRouteUrl: BehaviorSubject<string> = new BehaviorSubject<string>('');
  public setRouteUrl$: Observable<string> = this.setRouteUrl.asObservable();

  private setDetectIframe = new BehaviorSubject<boolean>(false);
  public getDetectIframe$ = this.setDetectIframe.asObservable();

  public setUserData(data: any): void {
    this.sharedUserInfo$.next(data);
    this.shareUserDate$.next(data);
  }
  public getUserData(): Observable<any> {
    return this.sharedUserInfo$.asObservable();
  }
  public getUserInfoData(): Observable<any> {
    return this.shareUserDate$.asObservable();
  }

  public setReferralStats(data: any): void {
    this.sharedStatsData$.next(data);
  }
  public getReferralStats(): Observable<any> {
    return this.sharedStatsData$.asObservable();
  }

  // HEADER LOCTION UPDATE SUBSCRIBE METHOD
  public setLocationChange(data: any): void {
    this.emitHeaderLocationChange$.next(data);
  }
  public getLocationChange(): Observable<any> {
    return this.emitHeaderLocationChange$.asObservable();
  }

  // Cart Summary Update
  public setCartSummaryData(data: any): void {
    this.emitCartSummaryUpdate$.next(data);
  }
  public getCartSummaryData(): Observable<any> {
    return this.emitCartSummaryUpdate$.asObservable();
  }

  // CART DATA UPDATE
  public setHasCartUpdate(data: any): void {
    this.emitCartDataUpdate$.next(data);
  }
  public getHasCartUpdate(): Observable<any> {
    return this.emitCartDataUpdate$.asObservable();
  }

  // UPDATE FILTER AFTER ADD CART ON EXPLORE
  public setUpdateFilterData(data: any): void {
    this.emitExploreFilterUpdate$.next(data);
  }
  public getUpdateFilterData(): Observable<any> {
    return this.emitExploreFilterUpdate$.asObservable();
  }

  // ADD/UPDATE TIP VALUE
  public setTipValue(data: any): void {
    this.emitUpdatedTipValue$.next(data);
  }
  public getTipValue(): Observable<any> {
    return this.emitUpdatedTipValue$.asObservable();
  }

  // CUSTOM TOASTER MESSAGE POPUP
  public setCustomToasterMessage(data: any): void {
    this.emitCustomToaster$.next(data);
  }
  public getCustomToasterMessage(): Observable<any> {
    return this.emitCustomToaster$.asObservable();
  }

  public setrefershServiceStyle(data: any): void {
    this.refershServiceStyle$.next(data);
  }
  public getrefershServiceStyle(): Observable<any> {
    return this.refershServiceStyle$.asObservable();
  }


  // SET PERVIOUS URL
  setPreviousUrl(previousUrl: string) {
    this.previousUrl.next(previousUrl);
  }
  setRouteFrom(setRouteUrl: string) {
    this.setRouteUrl.next(setRouteUrl);
  }

  // SET/GET DETECT IFRAME
  setIframe(flag: boolean) {
    this.setDetectIframe.next(flag);
  }
}
