import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, Subject } from 'rxjs';
import { OverlayEvent } from '../../interfaces/overlay.interface';
import { CartItemPayload, CartItemType, CartStreamUpdate, CartUpdateStreamData, DishActions } from '../../interfaces/cart.interface';

export interface NewCartItem {
  itemType: CartItemType;
  itemId: string;
  cartItemId: string;
  cartPortion: number;
}

@Injectable({
  providedIn: 'root'
})
export class OverlayService {

  private infoOverlaySub = new Subject<OverlayEvent>();
  infoOverlayStream = this.infoOverlaySub.asObservable();

  private cartUpdatedSub = new Subject<CartStreamUpdate>();
  cartUpdatedStream = this.cartUpdatedSub.asObservable();

  private itemAddedCartSub = new Subject<NewCartItem>();
  itemAddedCartStream = this.itemAddedCartSub.asObservable();

  private reorderCartUpdateSub = new Subject<any>();
  reorderCartUpdateStream = this.reorderCartUpdateSub.asObservable();

  private customizeComboPricePortion$ = new BehaviorSubject<any>(null);

  setOverlay(ev: OverlayEvent): void {
    this.infoOverlaySub.next(ev);
  }

  setCartUpdated(type?: CartItemType, data?: CartUpdateStreamData, updateType?: DishActions): void {
    this.cartUpdatedSub.next({ type, data, updateType });
  }

  newItemAddedToCart(item: NewCartItem): void {
    this.itemAddedCartSub.next(item);
  }

  setReorderCartUpdate(data?: any): void {
    this.reorderCartUpdateSub.next(data);
  }

  setCustomizeComboPricePortion(data: any): void {
    this.customizeComboPricePortion$.next(data);
  }

  getCustomizeComboPricePortion(): Observable<any> {
    return this.customizeComboPricePortion$.asObservable();
  }
}
