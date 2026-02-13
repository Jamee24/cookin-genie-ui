import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class GenieOtherInfoSidebarService {
  GenieData = {
    genieId: 0,
    flag: false,
  };
  private GenieOtherInfoSubject = new BehaviorSubject(this.GenieData);
  GenieOtherInfoSubjectObs = this.GenieOtherInfoSubject.asObservable();
  toggleGenieOtherInfoEditBar(obj: any): void {
    this.GenieOtherInfoSubject.next(obj);
  }

  private GenieIntroVideoSubject = new BehaviorSubject(this.GenieData);
  GenieIntroVideoSubjectObs = this.GenieIntroVideoSubject.asObservable();
  toggleGenieIntroVideoEditBar(obj: any): void {
    this.GenieIntroVideoSubject.next(obj);
  }
}
