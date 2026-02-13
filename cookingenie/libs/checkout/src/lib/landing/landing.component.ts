import { Router } from '@angular/router';
import { Location } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';

import { Store } from '@ngrx/store';
import { Observable, Subject, Subscription, finalize, of, takeUntil } from 'rxjs';

import { ToastrService } from '@cookingenie/toastr';
import { CookieService } from 'ngx-cookie-service';
import { SpinnerService } from '@cookingenie/ui/spinner';
import { IStepperOptions, IWizardStep, SteperService } from '@cookingenie/steper';
import { SummaryCartAction, SummaryCartActionEvent, SummaryServiceStyle } from '@cookingenie/card';
import { AuthService, CardsService, LocalStorageService, SessionStorageService, SharedService, TRACK_DESK, TokenService, TrackDeskPayload, deepClone, getFormattedGenieName, lsCoupon } from '@cookingenie/utility';
import { deleteCartItem, loadCartSuccess, selectCart, selectCartLoaded, updateCartItem } from '@cookingenie/data-store';
import { AddToCartItem, Cart, CartService, CreateOrderPayload, OverlayService, OverlayType } from '@cookingenie/utility';

import { Step1Component } from '../step1/step1.component';
import { Step2Component } from '../step-2/step-2.component';
import { Step3Component } from '../step3/step3.component';

const SLOT_UNAVAILABLE_MSG = 'Sorry schedule timeslot is not longer active or booked. Please select another slot.';
const SLOT_Passed_MSg = 'Cooking slot is passed out. Please select another cooking slot';
const ORDER_TECHINAL_ERROR_MSG = "Sorry, we couldn't process your order at this time. Please try again later or contact CookinGenie support for assistance.";
const INSUFFICIENT_FUNDS = "Insufficient funds, Please try with another card";

@Component({
  selector: 'cg-checkout-landing',
  templateUrl: './landing.component.html',
  styleUrls: ['./landing.component.scss'],
})
export class LandingComponent implements OnInit, OnDestroy {
  steps: IWizardStep[] = [
    {
      id: 1,
      step: 'Step 1 of 3',
      title: 'Where is your chef headed?',
      description: 'Enter your address and any special directions',
      data: null,
      component: Step1Component,
    },
    {
      id: 2,
      step: 'Step 2 of 3',
      title: 'Customize your experience',
      description: 'Tailor your choices to savor perfection while respecting your preferences and needs.',
      data: null,
      component: Step2Component,
    },
    {
      id: 3,
      step: 'Step 3 of 3',
      title: 'Choose a payment method to book your chef',
      description:
        'Seamless transactions, peace of mind—your preferred way to pay for delightful experiences',
      data: null,
      component: Step3Component,
      dataValidated: false,
    },
  ];
  stepperOptions: IStepperOptions = {
    custom: true,
    position: 'right',
  };

  cart: Cart | null = null;
  disabledButton = false;
  cartAddress = '';
  serviceStyle: SummaryServiceStyle | null = null;
  isCartLoaded$: Observable<boolean> = of(false);
  isCartEmpty = false;
  showAlertDialog = false;
  alertTitle = '';
  alertMsg = '';
  isOnlyGiftCard = false;
  disableBookChefButton = false;
  public isInIframe = false;
  private sub$ = new Subscription();
  private ngUnsubscribe$ = new Subject();

  constructor(
    private wizardService: SteperService,
    private store: Store,
    private cartService: CartService,
    private router: Router,
    private authService: AuthService,
    private localStorageService: LocalStorageService,
    private cookieService: CookieService,
    private sessionStorageService: SessionStorageService,
    private tokenService: TokenService,
    private toastrService: ToastrService,
    private spinnerService: SpinnerService,
    private location: Location,
    private overlayService: OverlayService,
    private sharedService: SharedService,
    private cardService: CardsService,
  ) { }

  ngOnInit(): void {
    this.sharedService.getDetectIframe$.subscribe(res => this.isInIframe = res);
    this.disableBookChefButton = false;
    const result = this.tokenService.getLoggedInExists();
    const routeUrl = this.router.url;
    if (!result) {
      this.authService.redirectUrl = routeUrl;
      this.router.navigate(['/auth/login']);
    }

    this.isCartLoaded$ = this.store.select(selectCartLoaded);

    this.sub$.add(
      this.store.select(selectCart).subscribe({
        next: (cart) => {
          this.spinnerService.hideSpinner();

          this.cart = cart;
          this.wizardService.setSharedState(cart);
          this.getGenieAvailability();
          if (cart) {
            this.isCartEmpty = false;
            this.serviceStyle = {
              id: cart.serviceStyleId,
              serviceType: cart.serviceType,
              servicePrice: cart.servicePrice,
              person: cart.servicePortion,
            };

            const onlyGiftCard = this.isOnlyGiftCardInCart(cart);

            if (onlyGiftCard !== this.isOnlyGiftCard) {
              this.isOnlyGiftCard = onlyGiftCard;
              this.setCheckoutSteps(this.isOnlyGiftCard);
            }
          } else {
            this.isCartEmpty = true;
          }

          this.cartAddress = cart?.customerAddress || this.sessionStorageService.getDataWithoutEncrypt('cartAddress') || '';
          this.disabledButton = false;
        },
      })
    );

    this.sub$.add(
      this.wizardService.getStepperNextButtonDisabled().subscribe({
        next: (res) => {
          this.disabledButton = res;
        },
      })
    );
  }

  ngOnDestroy(): void {
    this.sub$.unsubscribe();
  }

  setAlertDialog(isShow: boolean): void {
    this.showAlertDialog = isShow;
  }

  handleCartChanges(changes: SummaryCartActionEvent): void {
    this.spinnerService.showSpinner();
    if (changes.type === SummaryCartAction.DELETE_ITEM && changes.itemId) {
      this.store.dispatch(deleteCartItem({ itemId: changes.itemId }));
    } else if (
      changes.type === SummaryCartAction.UPDATE_ITEM &&
      changes.itemId &&
      changes.portion &&
      changes.price && changes.itemType
    ) {
      this.store.dispatch(
        updateCartItem({
          itemId: changes.itemId,
          portion: changes.portion,
          price: changes.price,
          itemType: changes.itemType
        })
      );
    } else if (changes.type === SummaryCartAction.VIEW_MENU && this.cart) {
      this.spinnerService.hideSpinner();
      this.router.navigate(['/genie', getFormattedGenieName(this.cart.genieName), this.cart.genieId]);
    }
  }

  onCancel(): void {
    if (this.cart) {

      if (this.isOnlyGiftCard) {
        this.location.back();
      } else {
        this.router.navigate(['/genie', getFormattedGenieName(this.cart.genieName), this.cart.genieId]);
      }

    }
  }

  onFinish(): void {
    const paymentInfo = this.paymentInfo as CreateOrderPayload;
    const trackDeskInfo = {} as TrackDeskPayload;
    const isTrackDesk = this.cookieService.get(TRACK_DESK) as string;
    if (isTrackDesk) {
      const trackDesk= JSON.parse(isTrackDesk);
      trackDeskInfo.linkId = trackDesk.linkId;
      trackDeskInfo.sourceId = trackDesk.sourceId;
      trackDeskInfo.clickid = trackDesk.clickid;
      paymentInfo.trackDeskModel = trackDeskInfo;
    }
    if (!this.cart) {
      this.toastrService.warning('Cart not found')
      return;
    }
    if (paymentInfo.remainingAmount) {
      if (!paymentInfo.cardInfo && !paymentInfo.cGWalletInfo) {
        this.alertTitle = 'Oops!';
        this.alertMsg = 'Please select a paymemt method.';
        this.setAlertDialog(true);
        return;
      } else if (
        !paymentInfo.cardInfo && paymentInfo.remainingAmount <= this.cart.totalAmount
      ) {
        this.alertTitle = 'Oops!';
        this.alertMsg = `Please select a paymemt method for remaining amount $${paymentInfo.remainingAmount.toFixed(2)}`;
        this.setAlertDialog(true);
        return;
      }
    } else {
      if ((this.paymentInfo.tipAmount && this.paymentInfo.tipPercentage) && !paymentInfo.cardInfo) {
        this.alertTitle = 'Oops!';
        this.alertMsg = 'Please select a card for billing tip for your chef.';
        this.setAlertDialog(true);
        return
      }
    }
    const payload = deepClone(paymentInfo) as any;
    delete payload['remainingAmount'];
    this.placeOrder(payload);
  }

  placeOrder(paymentInfo: CreateOrderPayload): void {
    this.spinnerService.showSpinner();
    this.sub$.add(
      this.cartService.placeOrder(paymentInfo)
        .pipe(finalize(() => this.spinnerService.hideSpinner()))
        .subscribe({
          next: (orderId) => {
            if (orderId) {
              this.router.navigate(['/checkout', 'thank-you', orderId]);
              this.localStorageService.removeData('cartId');
              this.sessionStorageService.removeData('cartZipCode');
              this.sessionStorageService.removeData('cartAddress');
              this.sessionStorageService.removeData('cartDate');
              this.sessionStorageService.removeData('cartTime');
              this.localStorageService.removeData('mkt_src');
              this.localStorageService.removeData('Flag');
              this.cookieService.delete(TRACK_DESK);
              this.cookieService.delete('dataParams');
              this.cookieService.delete(lsCoupon, '/');
              this.tokenService.removeCouponFromCookies();

              this.store.dispatch(loadCartSuccess({
                cart: null,
                zipCode: '',
                address: '',
                slot: {
                  date: '',
                  time: ''
                }
              }));
            }
          }, error: err => {
            if (err?.message?.message) {
              this.toastrService.error(err.message.message);
              if (err.message.message === SLOT_UNAVAILABLE_MSG || err.message.message === SLOT_Passed_MSg) {
                this.overlayService.setOverlay({
                  type: OverlayType.TAKE_CART_SLOT,
                  data: {
                    item: {} as AddToCartItem,
                    cart: this.cart,
                    fromChefDetail: false,
                  },
                });
              }
              else if (err.message.message === ORDER_TECHINAL_ERROR_MSG || err.message.message === INSUFFICIENT_FUNDS) {

                this.disableBookChefButton = true;
              }
              else {
                this.disableBookChefButton = false;
              }
            } else {
              this.toastrService.error('Something went wrong!');
            }
          }
        })
    );
  }

  get remainingAmount(): number {
    if (!this.paymentInfo) {
      return this.cart ? (this.cart.totalAmount+this.cart?.serviceFee) : 0;
    }

    return this.paymentInfo.remainingAmount;
  }

  get paymentInfo() {
    if (!this.steps.length) {
      return;
    }
    return this.isOnlyGiftCard ? this.steps[0].data : this.steps[2].data;
  }

  private isOnlyGiftCardInCart(cart: Cart): boolean {
    return cart.basketDetails.length === 0 && cart.comboItemList.length === 0 && cart.mealPrepCollection.length === 0 && cart.basketGiftDetailModel.length > 0;
  }

  private setCheckoutSteps(onlyGiftCard: boolean): void {
    if (onlyGiftCard) {
      this.steps = [{
        id: 1,
        step: 'Step 1 of 1',
        title: 'Choose a payment method to place your order',
        description:
          'Seamless transactions, peace of mind—your preferred way to pay for delightful experiences',
        data: this.steps.length === 3 ? this.steps[2].data : null,
        component: Step3Component,
        dataValidated: false,
      }];
    } else {
      this.steps = [
        {
          id: 1,
          step: 'Step 1 of 3',
          title: 'Where is your chef headed?',
          description: 'Enter your address and any special directions',
          data: null,
          component: Step1Component,
        },
        {
          id: 2,
          step: 'Step 2 of 3',
          title: 'Customize your experience',
          description: 'Tailor your choices to savor perfection while respecting your preferences and needs.',
          data: null,
          component: Step2Component,
        },
        {
          id: 3,
          step: 'Step 3 of 3',
          title: 'Choose a payment method to book your chef',
          description:
            'Seamless transactions, peace of mind—your preferred way to pay for delightful experiences',
          data: this.steps.length === 1 ? this.steps[0].data : null,
          component: Step3Component,
          dataValidated: false,
        },
      ];
    }
  }

  private getGenieAvailability() {
    if (this.cart?.availablityDate) {
      const model = {
        GenieId: this.cart.genieId,
        ScheduleDate: this.cart?.availablityDate,
        ToTime: this.cart?.toTime
      }
      this.cartService.validateTimeSlot(model).subscribe(
        res => {
          if (!res.isBookedSlotPassedOut) {
            this.disabledButton = false;
          }
          else {
            this.toastrService.error('Genie is no longer available, Please select another date');
            this.disabledButton = true;
          }
        }
      );
    }
  }

}
