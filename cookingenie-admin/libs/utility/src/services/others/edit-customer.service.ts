/* eslint-disable @typescript-eslint/no-explicit-any */
import { Injectable } from '@angular/core';
import { Guid } from 'guid-typescript';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class EditCustomerService {
  editCustomerData = {
    customerId: 0,
    addressId: Guid.EMPTY,
    flag: false,
    page: null,
    filter: null,
  };
  private customerEditSubject = new BehaviorSubject(this.editCustomerData);
  customerEditSubjectObs = this.customerEditSubject.asObservable();

  private addKitchenSubject = new BehaviorSubject(this.editCustomerData);
  addKitchenSubjectObs = this.addKitchenSubject.asObservable();


  toggleEditBar(obj: any): void {
    this.customerEditSubject.next(obj);
  }

  toggleEditKitchenBar(obj: any): void {
    this.addKitchenSubject.next(obj);
  }
}
