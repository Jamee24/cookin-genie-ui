import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class OrderUpdateService {
  constructor() {}

  orderData = {
    basketHeaderId: 0,
    flag: false,
    filters: [],
  };
  private orderSubject = new BehaviorSubject(this.orderData);
  orderSubjectObs = this.orderSubject.asObservable();
  toggleEditBar(obj): void {
    this.orderSubject.next(obj);
  }
}
