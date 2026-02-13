import { Injectable, inject } from '@angular/core';
import { createEffect, Actions, ofType } from '@ngrx/effects';
import { switchMap, catchError, of, map, finalize, withLatestFrom } from 'rxjs';
import * as CartActions from './cart.actions';
import * as CartFeature from './cart.reducer';
import { AddToCartItem, AddToCartResponseType, ApiResponse, BookSlotPayload, Cart, CartItemType, CartService, CartSlot, CartUpdateStreamData, DEFAULT_DATE_MONTH_DAY_YEAR, EMPTY_GUID, LocalStorageService, OverlayService, OverlayType, PricePersonInfo, SessionStorageService, deepClone, getFormattedGenieName } from '@cookingenie/utility';
import { Router } from '@angular/router';
import { PositiionType, ToastrService } from '@cookingenie/toastr';
import { formatDate } from '@angular/common';
import { SpinnerService } from '@cookingenie/ui/spinner';
import { Store, select } from '@ngrx/store';
import { selectCartState } from './cart.selectors';
import { clearTimeFromSearch } from '../search/search.actions';
import { format } from 'date-fns';

@Injectable()
export class CartEffects {
  private actions$ = inject(Actions);
  private cartService = inject(CartService);
  private router = inject(Router);
  private toastrService = inject(ToastrService);
  private overlayService = inject(OverlayService);
  private localStorageService = inject(LocalStorageService);
  private sessionStorageService = inject(SessionStorageService);
  private spinnerService = inject(SpinnerService);
  private store = inject(Store);

  getCart$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CartActions.getCart),
      switchMap(({ cartId }) => {
        if (cartId) {
          return this.cartService.getCart(cartId).pipe(
            map((cart) => {

              if (!cart) {
                // Cart not found
                this.store.dispatch(clearTimeFromSearch());
                this.localStorageService.removeData('cartId');
                this.sessionStorageService.removeData('cartZipCode');
                this.sessionStorageService.removeData('cartAddress');
                this.sessionStorageService.removeData('cartDate');
                this.sessionStorageService.removeData('cartTime');
                return CartActions.loadCartSuccess({
                  cart,
                  zipCode: '',
                  address: '',
                  slot: {
                    date: '',
                    time: ''
                  }
                });
              }

              const cartClone = deepClone(cart) as Cart;

              cartClone.basketDetails.forEach((item) => {
                const seletcedPortion = item.portionPriceJson.find(
                  (op) => op.portion === item.portionSize
                );
                if (seletcedPortion) {
                  seletcedPortion.isCartPortion = true;
                }
              });

              cartClone.comboItemList.forEach((item) => {
                const seletcedPortion = item.portionPriceJson.find(
                  (op) => op.portion === item.portionSize
                );
                if (seletcedPortion) {
                  seletcedPortion.isCartPortion = true;
                }
              });

              cartClone.basketGiftDetailModel.forEach((item) => {
                const seletcedPortion = item.giftCardCountDropDown.find(
                  (op) => op.value === item.cardCount
                );
                if (seletcedPortion) {
                  seletcedPortion.isSelected = true;
                }

                item.pricePersonList = item.giftCardCountDropDown.map(op => {
                  return {
                    portion: op.value,
                    price: item.priceperCount,
                    isCartPortion: op.isSelected
                  } as PricePersonInfo;
                });
              });

              let zipCode = '';
              let address = '';
              const slot: CartSlot = {
                date: '',
                time: ''
              };

              if (!cart.addressId || cart.addressId === EMPTY_GUID) {
                zipCode = this.sessionStorageService.getDataWithoutEncrypt('cartZipCode') || '';
                address = this.sessionStorageService.getDataWithoutEncrypt('cartAddress') || '';
              } else {
                zipCode = cart.customerAddress.split('-')[1].trim();
                address = cart.customerAddress;
              }

              if (!cart.availablityDate) {
                slot.date = this.sessionStorageService.getData('cartDate');
                slot.time = this.sessionStorageService.getData('cartTime');
              } else {
                slot.date = cart.availablityDate;
                slot.time = cart.toTime;
              }

              return CartActions.loadCartSuccess({ cart: cartClone, zipCode, address, slot });
            })
          );
        } else {
          return of(CartActions.loadCartSuccess({
            cart: null,
            zipCode: '',
            address: '',
            slot: {
              date: '',
              time: ''
            }
          }));
        }
      }),
      catchError((error: ApiResponse<void>) => {
        if (error.message?.messageType === 3) {
          // Cart not found
          this.localStorageService.removeData('cartId');
          return of(CartActions.loadCartSuccess({
            cart: null,
            zipCode: '',
            address: '',
            slot: {
              date: '',
              time: ''
            }
          }));
        } else {
          return of(CartActions.loadCartFailure({ error }));
        }
      })
    )
  );

  addToCart$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CartActions.addToCart),
      withLatestFrom(this.store.pipe(select(selectCartState))),
      switchMap(([{ payload, fromChefDetail }, cartState]) => {
        this.spinnerService.showSpinner();
        const cartItem = this.cleanAddToCartItem(payload);
        if (this.localStorageService.getDataWithoutEncrypt('mkt_src')) {
          cartItem.modeType = this.localStorageService.getDataWithoutEncrypt('mkt_src') as string;
        }
        return this.cartService.addToCart(cartItem).pipe(
          finalize(() => this.spinnerService.hideSpinner()),
          switchMap((response) => {
            if (!response) {
              this.toastrService.error(
                'Something went wrong',
                'Error',
                PositiionType.TopCenter
              );
              return of(CartActions.noopAction());
            }

            if (response.status === AddToCartResponseType.Success) {
              // window.scroll({
              //   top: 0,
              //   left: 0,
              //   behavior: 'smooth'
              // });

              this.toastrService.success(
                'Added to your cart.',
                payload.itemName,
                PositiionType.TopCenter,
                response.cartId
              );

              if (payload.itemType === CartItemType.Gift) {
                this.router.navigate(['gift-experience/all']);
                if (!payload.cartId || payload.cartId === EMPTY_GUID) {
                  this.localStorageService.saveDataWithoutEncrypt('cartId', response.cartId);
                }
                return of(CartActions.getCart({ cartId: response.cartId }));
              }

              // COMMENT CODE 04/08/2024 for Add Combo from Chef Special Page added New code on line start with (NEW_CODE_FOR_ADD_NEW_CHEF_SPECIAL) line (198)
              // if ((!fromChefDetail || payload.itemType === CartItemType.Combo) && payload.genieName) {
              //   this.router.navigate(['/genie', getFormattedGenieName(payload.genieName), payload.genieId]);
              // }
              // NEW_CODE_FOR_ADD_NEW_CHEF_SPECIAL
              if ((!fromChefDetail && payload.itemType === CartItemType.Combo) && payload.genieName) {
                // this.router.navigate(['/genie', getFormattedGenieName(payload.genieName), payload.genieId]);
                this.router.navigate(['/checkout']);
              }

              this.localStorageService.saveDataWithoutEncrypt('cartId', response.cartId);
              const cartUpdatePayload: CartUpdateStreamData = {
                itemId: payload.itemId,
                portionSize: payload.portionSize,
                genieId: payload.genieId
              }
              this.overlayService.setCartUpdated(payload.itemType, cartUpdatePayload, 'add');

              const needToBookSlot =
                !cartState.cart ||
                (cartState.cart.basketDetails.length === 0 &&
                  cartState.cart.comboItemList.length === 0);

              if (needToBookSlot) {
                const { date, time } = cartState.dateTimeSlot;
                if (date && time) {
                  const slotPayload: BookSlotPayload = {
                    cartId: response.cartId,
                    avaliablityDate: formatDate(date, 'yyyy-LL-dd', 'en-us'),
                    toTime: time,
                    genieId: payload.genieId,
                    portionSize: payload.portionSize,
                    itemType : payload.itemType,
                  };

                  return of(CartActions.bookCartSlot({ payload: slotPayload }));
                } else {
                  return of(CartActions.getCart({ cartId: response.cartId }));
                }
              } else {
                return of(CartActions.getCart({ cartId: response.cartId }));
              }
            } else if (response.status === AddToCartResponseType.AnotherGenie) {
              this.overlayService.setOverlay({
                type: OverlayType.SWAP_GENIE,
                data: {
                  item: payload,
                  fromChefDetail,
                },
              });
            }

            return of(CartActions.noopAction());
          }),
          catchError((error: ApiResponse<void>) => {
            if (error.message && error.message.messageType === 3) {
              this.toastrService.info(error.message.message);
              return of(CartActions.noopAction());
            }
            return of(CartActions.noopAction());
          })
        );
      })
    )
  );

  swapGenie$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CartActions.swapGenie),
      switchMap(({ payload, fromChefDetail, redirectionUrl }) => {
        this.spinnerService.showSpinner();
        const cartItem = this.cleanAddToCartItem(payload);

        return this.cartService.swapGenie(cartItem).pipe(
          finalize(() => this.spinnerService.hideSpinner()),
          switchMap((cartId) => {
            if (!cartId) {
              this.toastrService.error(
                'Something went wrong',
                'Error',
                PositiionType.TopCenter
              );
              return of(CartActions.noopAction());
            }
            if (redirectionUrl) {
              this.router.navigate(['/checkout']);
            } else if (!fromChefDetail && payload.genieName) {
              this.router.navigate(['/genie', getFormattedGenieName(payload.genieName), payload.genieId]);
            }
            this.toastrService.success(
              'Added to your order.',
              payload.itemName,
              PositiionType.TopCenter,
              cartId
            );

            this.localStorageService.saveDataWithoutEncrypt('cartId', cartId);
            const cartUpdatePayload: CartUpdateStreamData = {
              itemId: payload.itemId,
              portionSize: payload.portionSize,
              genieId: payload.genieId
            }
            this.overlayService.setCartUpdated(payload.itemType, cartUpdatePayload, 'add');

            const date = this.sessionStorageService.getDataWithoutEncrypt('cartDate');
            const time = this.sessionStorageService.getDataWithoutEncrypt('cartTime');

            if (date && time) {
              const slotPayload: BookSlotPayload = {
                cartId: cartId,
                avaliablityDate: formatDate(date, 'yyyy-LL-dd', 'en-us'),
                toTime: time,
                genieId: payload.genieId,
                portionSize: payload.portionSize,
                itemType: payload.itemType,
              };

              return of(CartActions.bookCartSlot({ payload: slotPayload }));
            }

            return of(CartActions.getCart({ cartId: cartId }));
          }),
          catchError((error) => {
            return of(CartActions.noopAction());
          })
        );
      })
    )
  );

  deleteCartItem$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CartActions.deleteCartItem),
      switchMap(({ itemId, cartItemType, data }) =>
        this.cartService.deleteCartItem(itemId).pipe(
          map((isDeleted) => {
            if (isDeleted) {
              // window.scroll({
              //   top: 0,
              //   left: 0,
              //   behavior: 'smooth'
              // });
              const cartUpdatePayload: CartUpdateStreamData = {
                itemId: data?.itemId,
                genieId: data?.genieId
              }
              this.overlayService.setCartUpdated(cartItemType, cartUpdatePayload, 'delete');
              const cartId = this.localStorageService.getDataWithoutEncrypt('cartId') as string || '';
              return CartActions.getCart({ cartId });
            } else {
              this.toastrService.error(
                'Failed to delete item from cart.',
                'Failed'
              );
              return CartActions.noopAction();
            }
          })
        )
      ),
      catchError((error) => {
        return of(CartActions.noopAction());
      })
    )
  );

  updateCartItem$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CartActions.updateCartItem),
      switchMap(({ itemId, portion, price, itemType }) =>
        this.cartService.updateCartItem(itemId, portion, price, itemType).pipe(
          map((isUpdated) => {
            if (isUpdated) {
              this.overlayService.setCartUpdated();
              const cartId = this.localStorageService.getDataWithoutEncrypt('cartId') as string || '';
              this.toastrService.success('Portion updated successfully.', 'Success');
              return CartActions.getCart({ cartId });
            } else {
              this.toastrService.error(
                'Failed to update item portion.',
                'Failed'
              );
              return CartActions.noopAction();
            }
          })
        )
      ),
      catchError((error) => {
        return of(CartActions.noopAction());
      })
    )
  );

  updateCartItemInstruction$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CartActions.updateCartItemInstruction),
      switchMap(({ cartItemId, menuItemId, instructionNote, isCombo }) => {
        return this.cartService
          .updateCartItemInstruction(cartItemId, menuItemId, instructionNote, isCombo)
          .pipe(
            map((isUpdated) => {
              if (isUpdated) {
                this.overlayService.setCartUpdated();
                const cartId = this.localStorageService.getDataWithoutEncrypt('cartId') as string || '';
                return CartActions.getCart({ cartId });
              } else {
                this.toastrService.error(
                  'Failed to update item portion.',
                  'Failed'
                );
                return CartActions.noopAction();
              }
            })
          );
      }),
      catchError((error) => {
        return of(CartActions.noopAction());
      })
    )
  );

  bookCartSlot$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CartActions.bookCartSlot),
      switchMap(({ payload }) => {
        const { cartId } = payload;
        return this.cartService.bookCartSlot(payload)
          .pipe(
            switchMap((status) => {
              if (status === 1) {
                const [year, month, day] = payload.avaliablityDate.split('-');
                this.toastrService.success(
                  `You have selected ${payload.toTime} slot on ${month}/${day}/${year}.`,
                  'Time slot chosen'
                );
              } else {
                this.toastrService.error(
                  `The selected slot is not available. Please select another slot.`,
                  'Slot booking failed'
                );
              }
              return of(CartActions.getCart({ cartId }));
            }),
            catchError((error) => {
              this.toastrService.error(
                `The selected slot is not available. Please select another slot.`,
                'Slot booking failed'
              );
              this.sessionStorageService.removeData('cartDate');
              this.sessionStorageService.removeData('cartTime');
              const cartId = this.localStorageService.getDataWithoutEncrypt('cartId') || '';
              return of(CartActions.getCart({ cartId }));
            })
          )
      })
    )
  );

  cleanAddToCartItem(item: AddToCartItem): AddToCartItem {
    const newItem = deepClone(item);
    delete newItem.genieName;
    delete newItem.genieImagePath;
    return newItem;
  }
}
