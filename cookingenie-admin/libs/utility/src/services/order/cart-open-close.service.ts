import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CartOpenCloseService {
  private cartOpenClose = new BehaviorSubject<boolean>(false);
  readonly cartDisplay = this.cartOpenClose.asObservable();

  setCartDisplay(_display:any) {
    this.cartOpenClose.next(_display);
  }
}
