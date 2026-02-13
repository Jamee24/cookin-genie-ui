import { Injectable } from '@angular/core';
import { Subject, Observable, BehaviorSubject } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class SubjectBehaviourService {
  ReOrderSubject: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(
    false
  );
  ReOrderObservable = this.ReOrderSubject.asObservable();
  constructor() {}

  ReOrderFunction(val: boolean) {
    this.ReOrderSubject.next(val);
  }
}
