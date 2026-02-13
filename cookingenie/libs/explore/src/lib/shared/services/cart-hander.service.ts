import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import {
  addToCart,
  swapGenie,
  selectUserId,
  CartState,
  selectCartState,
  initialCartState,
  updateCartZipCode,
  updateCartSlot,
} from '@cookingenie/data-store';
import { ToastrService } from '@cookingenie/toastr';
import {
  AddToCartItem,
  Cart,
  CartItemPayload,
  CartItemType,
  CartService,
  DeviceInfo,
  EMPTY_GUID,
  LocalStorageService,
  OverlayService,
  OverlayType,
  Search,
  SessionStorageService,
} from '@cookingenie/utility';
import { Store } from '@ngrx/store';
import { Subject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CartHanderService {

  private customerId = EMPTY_GUID;
  private addToCartSub = new Subject();
  private cartState: CartState = initialCartState;
  addtoCartStream = this.addToCartSub.asObservable();

  constructor(
    private store: Store,
    private router: Router,
    private overlayService: OverlayService,
    private localStorageService: LocalStorageService,
    private sessionStorageService: SessionStorageService,
    private toasterService: ToastrService,
    private cartService: CartService
  ) {
    this.store.select(selectUserId).subscribe({
      next: userId => {
        this.customerId = userId;
      }
    });

    this.store.select(selectCartState).subscribe({
      next: cartState => {
        this.cartState = cartState;
      }
    });
  }

  addToCart(
    item: AddToCartItem,
    searchInfo: Search,
    fromChefDetail?: boolean,
  ): void {

    if (this.cartState.cart && !this.canProceedAddToCart(this.cartState.cart, item)) {
      return;
    }

    // Check if Location and Date is provided by user
    // If no info is present dialogs will be prompted to take the required info
    const selectedDate = this.cartState.dateTimeSlot.date || searchInfo.date?.preferredDate;
    const selectedTime = this.cartState.dateTimeSlot.time || searchInfo.time;
    const zipCode = this.cartState.zipCode || searchInfo.location?.zipCode;
    const address = this.cartState.address || searchInfo.location.formattedAddress;

    const validateModel = {
      GenieId: item.genieId,
      ScheduleDate: selectedDate,
      ToTime: selectedTime,
      itemType: item.itemType
    }

    // Check If cart already has a item from another chef
    if (this.cartState.cart && this.cartState.cart.genieId !== item.genieId && this.cartState.cart.genieId !== EMPTY_GUID) {
      this.overlayService.setOverlay({
        type: OverlayType.SEARCH_INFO,
        data: {
          item,
          zipCode,
          address,
          selectedDate,
          selectedTime,
          fromChefDetail,
          isSwapGenie: true,
        },
      });
    } else {
      if (validateModel.ScheduleDate && validateModel.ToTime) {
        this.cartService.validateTimeSlot(validateModel).pipe()
          .subscribe(
            {
              next: (responseModel) => {
                if (!responseModel.isBookedSlotPassedOut) {
                  if (selectedDate && selectedTime && zipCode) {
                    // if (item.itemType === CartItemType.Combo && !fromChefDetail) {
                    //   // this.router.navigate(['/checkout']);
                    //   this.router.navigate(['/explore', 'chef', item.genieId], {
                    //     queryParams: {
                    //       comboId: item.itemId,
                    //     },
                    //   });
                    // } else {
                      if (!this.cartState.zipCode && !this.cartState.address) {
                        this.sessionStorageService.saveDataWithoutEncrypt('cartZipCode', zipCode);
                        this.sessionStorageService.saveDataWithoutEncrypt('cartAddress', address);
                        this.store.dispatch(updateCartZipCode({
                          zipCode,
                          address
                        }));
                      }
                      if (!this.cartState.dateTimeSlot.date || !this.cartState.dateTimeSlot.time) {
                        this.sessionStorageService.saveDataWithoutEncrypt('cartDate', selectedDate);
                        this.sessionStorageService.saveDataWithoutEncrypt('cartTime', selectedTime);
                        this.store.dispatch(updateCartSlot({
                          date: selectedDate,
                          time: selectedTime
                        }));
                      }
                      this.store.dispatch(addToCart({ payload: this.getAddToCartPayload(item, this.cartState.deviceInfo, this.customerId), fromChefDetail }));
                    // }
                  } else {
                    this.overlayService.setOverlay({
                      type: OverlayType.SEARCH_INFO,
                      data: {
                        zipCode,
                        address,
                        selectedDate,
                        selectedTime,
                        item,
                        fromChefDetail
                      },
                    });
                  }
                }
                else {
                  this.toasterService.error('Genie is no longer available, Please select another date');
                }
              }
            }
          )
      }
      else {
        this.overlayService.setOverlay({
          type: OverlayType.SEARCH_INFO,
          data: {
            item,
            zipCode,
            address,
            selectedDate,
            selectedTime,
            fromChefDetail,
            isSwapGenie: false,
          },
        });
      }
    }

    // Else
    // Todo: Dispach an action to Cart Store
  }

  swapGenie(
    item: AddToCartItem,
    fromChefDetail?: boolean,
    redirectionUrl?: string,
  ): void {
    this.store.dispatch(
      swapGenie({
        payload: this.getAddToCartPayload(
          item,
          this.cartState.deviceInfo,
          this.customerId
        ),
        fromChefDetail,
        redirectionUrl
      })
    );
  }

  getAddToCartPayload(
    item: AddToCartItem,
    deviceInfo: DeviceInfo,
    customerId: string
  ): CartItemPayload {
    const cartId = this.localStorageService.getDataWithoutEncrypt('cartId') || EMPTY_GUID; // TODO
    return {
      cartId,
      customerId: customerId || EMPTY_GUID,
      ...item,
      ...deviceInfo,
    };
  }

  private canProceedAddToCart(cart: Cart, item: AddToCartItem): boolean {
    if (cart.genieId !== item.genieId) {
      return true;
    }
    if (cart.basketDetails.length > 0 && item.itemType === CartItemType.Combo) {
      this.toasterService.info('You cannot add Chef Specials as you have added Alacarte items to the order. Please reach out to us at Support@cookingenie.com for any queries.');
      return false;
    } else if (cart.comboItemList.length > 0 && item.itemType === CartItemType.Dish) {
      this.toasterService.info('You cannot add Alacarte as you have added Chef Special items to the order. Please reach out to us at Support@cookingenie.com for any queries.');
      return false;
    }
    return true;
  }
}
