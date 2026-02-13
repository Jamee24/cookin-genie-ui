import { BehaviorSubject } from 'rxjs';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class EditSchedularBarService {
  //////Profile edit bar
  editBarData = {
    id: null,
    notificationId: null,
    flag: false,
  };
  private editBar = new BehaviorSubject(this.editBarData);
  editBarObs = this.editBar.asObservable();
  toggleEditBar(obj): void {
    this.editBar.next(obj);
  }
  constructor() {}
}
