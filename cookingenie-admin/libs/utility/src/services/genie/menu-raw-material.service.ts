import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class MenuRawMaterialService {
  menuData = {
    menuId: 0,
    portion4: null,
    portion8: null,
    flag: false,
  };
  private menuSubject = new BehaviorSubject(this.menuData);
  menuSubjectObs = this.menuSubject.asObservable();
  toggleEditBar(obj:any): void {
    this.menuSubject.next(obj);
  }
}
