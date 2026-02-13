/* eslint-disable @typescript-eslint/no-explicit-any */
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class EditOrderImageService {
  editOrderImageData = {
    orderId: 0,
    flag: false,
  };

  private addOrderImageSubject = new BehaviorSubject(this.editOrderImageData);
  addOrderImageObs = this.addOrderImageSubject.asObservable();

  toggleEditOrderImageBar(obj: any): void {
    this.addOrderImageSubject.next(obj);
  }
}
