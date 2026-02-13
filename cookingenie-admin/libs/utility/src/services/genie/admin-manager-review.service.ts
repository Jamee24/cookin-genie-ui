/* eslint-disable @typescript-eslint/no-explicit-any */
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class AdminManagerReviewService {
  AdminOrderReviewData = {
    orderId: 0,
    genieId: 0,
    flag: false,
    filter: [],
  };
  private AdminOrderReviewSubject = new BehaviorSubject(
    this.AdminOrderReviewData
  );
  AdminOrderReviewSubjectObs = this.AdminOrderReviewSubject.asObservable();
  toggleEditBar(obj: any): void {
    this.AdminOrderReviewSubject.next(obj);
  }
}
