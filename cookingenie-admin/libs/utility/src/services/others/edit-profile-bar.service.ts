import { BehaviorSubject } from 'rxjs';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class EditProfileBarService {
  editBarData = {
    id: null,
    flag: false,
    edit: '',
  };
  private editBar = new BehaviorSubject(this.editBarData);
  editBarObs = this.editBar.asObservable();
  toggleEditBar(obj:any): void {
    this.editBar.next(obj);
  }
}
