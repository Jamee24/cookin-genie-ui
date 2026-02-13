import { Component, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { AddDishEvent } from '@cookingenie/card';
import { CartState, initialCartState, selectCartState, selectSearchInfo, updateCartItem } from '@cookingenie/data-store';
import { CartHanderService } from '@cookingenie/explore';
import { ToastrService } from '@cookingenie/toastr';
import { AddToCartItem, Cart, CartItemType, MealPrep, OverlayService, OverlayType, Search } from '@cookingenie/utility';
import { Store } from '@ngrx/store';

@Component({
  selector: 'cg-meal-prep-list',
  templateUrl: './meal-prep-list.component.html',
  styleUrls: ['./meal-prep-list.component.scss'],
})
export class MealPrepListComponent implements OnInit, OnChanges {

  @Input() mealPrep: MealPrep[] = [];
  @Input() isLoaded = false;
  @Input() cart: Cart | null = null;
  private cartState: CartState = initialCartState;
  private searchInfo!: Search;

  constructor(
    private store: Store,
    private cartHandlerService: CartHanderService,
    private overlayService: OverlayService,
    private alertService: ToastrService,
    // private renderer: Renderer2,
    // private router: Router,
  ) { }

  ngOnInit(): void {
    this.store.select(selectSearchInfo).subscribe({
      next: (search) => {
        this.searchInfo = search;
        // if (this.searchInfo.date) {
        //   if (this.searchInfo.date.preferredDate) {
        //     const splitDate = this.searchInfo.date.preferredDate.split('-');
        //     this.selectedCalendarDate = startOfMonth(new Date(Number(splitDate[0]), Number(splitDate[1]) - 1, Number(splitDate[2]), 0, 0, 0));
        //   }
        // }
      }
    })

    this.store.select(selectCartState).subscribe({
      next: cartState => {
        this.cartState = cartState;
      }
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes) {
      if (this.cart && (this.mealPrep && this.mealPrep.length > 0) && (this.cart.genieId === this.mealPrep[0].genieId)) {
        this.mealPrep.map(x => {
          if (x.itemId === this.cart?.mealPrepCollection[0].itemId) {
            x.cartItemId = this.cart?.mealPrepCollection[0].id
          } else {
            x.cartItemId = null;
          }
        });
      } else {
        this.mealPrep.map(x => x.cartItemId = null);
      }
    }
  }

  addToCart(ev: AddDishEvent, mp: MealPrep): void {
    if ((ev.type === 'add' && ev.selectedPrice) && this.cart && this.cart.mealPrepCollection.length > 0 && mp.genieId === this.cart.genieId) {
      this.alertService.warning("You cannot add more than one Meal Prep in a cart. Please reach out to us at Support@cookingenie.com for any queries.");
      return;
    }
    if ((ev.type === 'add' || ev.type === 'update') && ev.selectedPrice) {
      const zipCode = this.cartState.zipCode || this.searchInfo.location?.zipCode;
      const address = this.cartState.address || this.searchInfo.location.formattedAddress;
      const genieId = mp.genieId;
      const data: AddToCartItem = {
        genieId: mp.genieId,
        genieName: mp.genieName,
        genieImagePath: mp.genieImage,
        portionSize: ev && ev.selectedPrice ? ev.selectedPrice?.portion : 0,
        price: ev && ev.selectedPrice ? ev.selectedPrice?.price : 0,
        itemType: CartItemType.MealPrep,
        itemId: mp.itemId,
        itemName: mp.itemName,
        cartComboItemEditDetail: [],
        giftCardCommunicationModel: []
      }
      const selectedDate = this.cartState.dateTimeSlot.date || this.searchInfo.date?.preferredDate;
      const selectedTime = this.cartState.dateTimeSlot.time || this.searchInfo.time;
      this.overlayService.setOverlay({
        type: OverlayType.SEARCH_INFO,
        data: {
          item: data,
          zipCode,
          address,
          selectedDate,
          selectedTime,
          genieId,
          fromChefDetail: true
        },
      });
    } else if (ev.type === 'update_portion' && ev.selectedPrice) {
      this.store.dispatch(updateCartItem({
        itemId: mp.cartItemId || '',
        portion: ev.selectedPrice.portion,
        price: ev.selectedPrice.price,
        itemType: CartItemType.MealPrep
      }));
    }
  }


}
