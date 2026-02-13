import { Injectable } from '@angular/core';
import { IWizardStep } from './steper.model';
import { BehaviorSubject, Observable, Subject } from 'rxjs';

export type StepActionType = 'next' | 'prev';

@Injectable({
  providedIn: 'root'
})
export class SteperService {

  private steps: IWizardStep[] = [];
  private sharedStateSub$ = new BehaviorSubject<any>(null);
  sharedStateStream = this.sharedStateSub$.asObservable();

  private nextClickSub$ = new Subject<void>();
  private prevClickSub$ = new Subject<void>();
  private changeStepSub$ = new Subject<StepActionType>();
  private disableNextButtonSub$ = new Subject<boolean>();

  nextClickStream = this.nextClickSub$.asObservable();
  prevClickStream = this.prevClickSub$.asObservable();
  changeStepStream = this.changeStepSub$.asObservable();

  getSteps(): IWizardStep[] {
    return this.steps;
  }

  setSteps(config: IWizardStep[]): void {
    this.steps = config;
  }

  setSharedState(data: any): void {
    this.sharedStateSub$.next(data);
  }

  nextClicked(): void {
    this.nextClickSub$.next();
  }

  prevClicked(): void {
    this.prevClickSub$.next();
  }

  goNext() {
    this.changeStepSub$.next('next');
  }

  goPrev() {
    this.changeStepSub$.next('prev');
  }

  setStepperNextButtonDisabled(val: boolean){
    this.disableNextButtonSub$.next(val);
  }

  getStepperNextButtonDisabled(): Observable<boolean> {
    return this.disableNextButtonSub$.asObservable();
  }
}
