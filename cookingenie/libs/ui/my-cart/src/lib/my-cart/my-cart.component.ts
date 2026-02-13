import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconsComponent } from '@cookingenie/icons';
import { Cart, ClickOutsideDirective, SlideUpDownAnimation, getFormattedGenieName } from '@cookingenie/utility';
import { Observable } from 'rxjs/internal/Observable';
import { Router } from '@angular/router';
import { Store } from '@ngrx/store';
import {
  deleteCartItem,
  getCart,
  selectCart,
  selectCartLoaded,
  selectShowFloatingCart,
  showFloatingCart,
} from '@cookingenie/data-store';
import { Subscription } from 'rxjs';
import { CartCardComponent, SummaryCartAction, SummaryCartActionEvent, SummaryServiceStyle } from '@cookingenie/card';

@Component({
  selector: 'cg-my-cart',
  standalone: true,
  imports: [CommonModule, IconsComponent, ClickOutsideDirective, CartCardComponent],
  templateUrl: './my-cart.component.html',
  styleUrls: ['./my-cart.component.scss'],
  animations: [SlideUpDownAnimation]
})
export class MyCartComponent implements OnInit, OnDestroy {

  // public showCart$!: Observable<boolean>;
  public cartItems = 0;
  public cart: Cart | null = null;
  public serviceStyle: SummaryServiceStyle | null = null;
  public isShowMyCart = false;
  private sub$ = new Subscription();

  constructor(
    private store$: Store,
    private router: Router,
  ) { }

  ngOnInit(): void {
    // this.showCart$ = this.store$.select(selectShowFloatingCart);

    this.sub$.add(
      this.store$.select(selectCart).subscribe({
        next: cart => {
          if (cart) {
            this.setMyCart(cart);
          } else {
            this.resetMyCart();
          }
          this.cart = cart;
        }
      })
    );
  }

  setMyCart(cart: Cart) {
    // this.cartValue = cart.totalAmount;
    if (cart.basketDetails.length) {
      // this.cartImage = cart.imagePath;
      this.cartItems = cart.basketDetails.length + cart.basketGiftDetailModel.length;
      // this.cartShowMenu = true;
      // this.cartTitle = cart.genieName || cart.genieAliasName;
      // this.cartGenieId = cart.genieId;
    } else if (cart.comboItemList.length) {
      // this.cartImage = cart.imagePath;
      this.cartItems = cart.comboItemList.length + cart.basketGiftDetailModel.length;
      // this.cartShowMenu = true;
      // this.cartTitle = cart.genieName;
      // this.cartGenieId = cart.genieId;
    } else if (cart.mealPrepCollection.length) {
      // this.cartImage = cart.imagePath;
      this.cartItems = cart.mealPrepCollection.length + cart.basketGiftDetailModel.length;
      // this.cartShowMenu = true;
      // this.cartTitle = cart.genieName;
      // this.cartGenieId = cart.genieId;
    }  else if (cart.basketGiftDetailModel.length) {
      this.cartItems = cart.basketGiftDetailModel.length
      // this.cartShowMenu = false;
      // this.cartTitle = 'Gift Card';
      // this.cartImage = cart.imagePath || cart.basketGiftDetailModel[0].imagePath || '';
    } else {
      this.cartItems = 0;
      // this.cartShowMenu = false;
    }
    this.serviceStyle = {
      id: cart.serviceStyleId,
      serviceType: cart.serviceType,
      servicePrice: cart.servicePrice,
      person: cart.servicePortion,
    };
  }

  resetMyCart(): void {
    this.cartItems = 0;
  }

  onToggleMyCart(): void {
    if (this.cart) {
      this.isShowMyCart = !this.isShowMyCart;
    }
  }

  handleCartChanges(changes: SummaryCartActionEvent): void {
    if (changes.type === SummaryCartAction.DELETE_ITEM && changes.itemId && changes.data) {
      this.store$.dispatch(deleteCartItem({ itemId: changes.itemId, cartItemType: Number(changes.itemType), data: changes.data}));
    } else if (changes.type === SummaryCartAction.CHECKOUT) {
      // if (!this.cart?.availablityDate ||
      //   !this.cart.fromTime ||
      //   !this.cart.toTime
      // ) {
      //   this.overlayService.setOverlay({
      //     type: OverlayType.TAKE_CART_SLOT,
      //     data: {
      //       item: {} as AddToCartItem,
      //       cart: this.cart,
      //       fromChefDetail: true,
      //     },
      //   });
      // } else {
      //   this.router.navigate(['/checkout']);
      // }
      this.router.navigate(['/checkout']);
    } else if (changes.type === SummaryCartAction.VIEW_MENU && this.cart) {
      this.router.navigate(['/genie', getFormattedGenieName(this.cart.genieName), this.cart.genieId]);
    }
    this.isShowMyCart = false;
  }

  onCartDropdownClose(): void {
    this.isShowMyCart = false;
  }

  ngOnDestroy(): void {
    this.sub$.unsubscribe();
  }
}
