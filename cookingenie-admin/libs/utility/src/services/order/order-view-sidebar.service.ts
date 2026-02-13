import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class OrderViewSidebarService {
  constructor() {}
  OrderData = {
    orderId: null,
    customerId: null,
    flag: false,
  };
  private OrderViewSubject = new BehaviorSubject(this.OrderData);
  orderViewSubjectObs = this.OrderViewSubject.asObservable();
  toggleEditBar(obj): void {
    this.OrderViewSubject.next(obj);
  }
}
