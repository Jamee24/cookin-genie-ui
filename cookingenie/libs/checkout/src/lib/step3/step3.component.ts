import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, Validators } from '@angular/forms';
import { ApplyCoupanComponent } from '../apply-coupan/apply-coupan.component';
import { CancellationPolicyComponent } from '../cancellation-policy/cancellation-policy.component';
import { AddCardFormComponent } from '@cookingenie/add-card-form';
import { Subscription, finalize, retry } from 'rxjs';
import { SteperBaseComponent, SteperService } from '@cookingenie/steper';
import {
  BillingCard,
  CardInfo,
  CardsService,
  Cart,
  CartService,
  CouponChangeEvent,
  CouponInfo,
  CouponPayload,
  GiftCardInfo,
  IReferralStatus,
  ITip,
  LocalStorageService,
  OrderStatusType,
  ReferralService,
  TokenService,
  WalletInfo,
  calucateTipAmount,
} from '@cookingenie/utility';
import { Store } from '@ngrx/store';
import { BillingComponent, BillingModule } from '@cookingenie/billing';
import { selectCart, selectUserId } from '@cookingenie/data-store';
import { ToggleComponent } from '@cookingenie/forms';
import { TipFormComponent } from '@cookingenie/tip-form';
import { ToastrService } from '@cookingenie/toastr';
import { SpinnerService } from '@cookingenie/ui/spinner';

@Component({
  selector: 'cg-step3',
  standalone: true,
  imports: [
    CommonModule,
    AddCardFormComponent,
    ApplyCoupanComponent,
    CancellationPolicyComponent,
    BillingModule,
    ToggleComponent,
    TipFormComponent
  ],
  templateUrl: './step3.component.html',
})
export class Step3Component extends SteperBaseComponent implements OnInit, OnDestroy {
  @ViewChild('billingComponentRef') billingComponentRef!: BillingComponent;
  @ViewChild('couponComponentRef') couponComponentRef!: ApplyCoupanComponent;
  cardVisible = false;
  selectedCard: BillingCard | null = null;
  cart: Cart | null = null;
  userId = '';

  coupon = '';
  giftCard = '';
  cgWallet = 0;
  useWallet = false;
  tipList: ITip[] = [];
  isCustomTip = false;

  remainingCartAmount = 0;
  redeemableWalletAmount = 0;

  isCouponApplied = false;
  isGiftCardApplied = false;
  isInvalidCoupon = false;
  isInvalidGiftCard = false;
  couponDiscount = 0;
  giftCardDiscount = 0;
  giftCardRemaining = 0;
  isOnlyGiftCard = false;
  expendPromoSection = false;
  orderDate = '';
  tipAdded = false;

  sub$ = new Subscription();

  constructor(
    private store: Store,
    private wizardService: SteperService,
    private cartService: CartService,
    private refferalService: ReferralService,
    private alertService: ToastrService,
    private spinnerService: SpinnerService,
    private tokenService: TokenService,
    private cardService: CardsService,
  ) {
    const formcontrols = {
      cardInfo: new FormControl<CardInfo | null>(null),
      couponInfo: new FormControl<CouponInfo | null>(null),
      giftInfo: new FormControl<GiftCardInfo | null>(null),
      cGWalletInfo: new FormControl<WalletInfo | null>({ amount: 0 }),
      tipAmount: new FormControl<number>(0, [Validators.required]),
      tipPercentage: new FormControl<number>(0, [Validators.required]),
      amount: new FormControl<number>(0, [Validators.required]),
      remainingAmount: new FormControl<number>(0, [Validators.required]),
      cartId: new FormControl<string>('', [Validators.required]),
      orderDate: new FormControl<string>('', [Validators.required]),
      isHubSpotUser: new FormControl<boolean>(false)
    };
    super(3, wizardService.getSteps(), true, formcontrols);
  }

  ngOnInit() {
    this.sub$.add(
      this.store.select(selectUserId).subscribe({
        next: (userId) => {
          this.userId = userId;
        },
      })
    );

    this.sub$.add(
      this.wizardService.prevClickStream.subscribe({
        next: () => {
          this.form.patchValue({
            cGWalletInfo: { amount: 0 },
            cardInfo: null,
            couponInfo: null,
            giftInfo: null,
            tipPercentage: 0,
            tipAmount: 0,
            remainingAmount: (this.cart?.totalAmount||0) + (this.cart?.serviceFee||0)
          });
          this.wizardService.goPrev();
        },
      })
    );

    this.sub$.add(
      // this.wizardService.sharedStateStream.subscribe({
      this.store.select(selectCart)
        // .pipe(take(1))
        .subscribe({
          next: (cart: Cart | null) => {
            this.cart = cart;
            if (this.cart) {
              this.orderDate = this.cart.availablityDate;
              this.isOnlyGiftCard = this.isOnlyGiftCardInCart(this.cart);

              if (this.isOnlyGiftCard) {
                this.form.get('giftInfo')?.setValue(null);
                this.form.get('tipAmount')?.setValue(0);
                this.form.get('tipPercentage')?.setValue(0);
              }

              this.remainingCartAmount = this.cart.totalAmount;

              const cartIdCtrl = this.form.get('cartId');
              if (cartIdCtrl) {
                cartIdCtrl.setValue(this.cart.id);
              }

              const orderDateCtrl = this.form.get('orderDate');
              if (orderDateCtrl) {
                orderDateCtrl.setValue(this.orderDate);
              }

              const amountCtrl = this.form.get('amount');
              amountCtrl?.setValue(this.cart.totalAmount);

              const rAmountCtrl = this.form.get('remainingAmount');
              rAmountCtrl?.setValue(this.cart.totalAmount+this.cart.serviceFee);

              const tipPercentageCtrl = this.form.get('tipPercentage');
              const tipCtrl = this.form.get('tipAmount');
              const tipAmount = calucateTipAmount(tipPercentageCtrl?.value, this.cart.totalItemAmount, this.cart.serviceStyleAmount);
              tipCtrl?.setValue(tipAmount);

              const checkCouponExist = this.tokenService.getCouponFromCookies();
              if (checkCouponExist) {
                this.expendPromoSection = true;
                const couponCode = JSON.parse(checkCouponExist);
                this.coupon = couponCode.Code;
                setTimeout(() => {
                  if (this.couponComponentRef) {
                    this.couponComponentRef.couponCtrl.patchValue(this.coupon);
                  }
                }, 1000);
                this.isCouponApplied = true;
              }
              if (this.isCouponApplied || this.isGiftCardApplied) {
                this.applyCoupon();
              }
            }
          },
        })
    );

    this.sub$.add(
      this.refferalService.GetReferralStats().subscribe({
        next: stats => {
          const data = stats.data as IReferralStatus;
          this.cgWallet = data?.cashWallet && data.cashWallet > 0 ? data.cashWallet : 0;
        }
      })
    );
  }

  get getTipAmount(): number {
    return this.form.controls['tipAmount'].value;
  }

  onCardSelection(card: BillingCard) {
    this.spinnerService.showSpinner();
    this.setSelectedCardInfo(card);
    if (this.tipAdded) {
      this.checkCardExpiryForTip(card);
    } else {
      this.spinnerService.hideSpinner();
    }
    // this.selectedCard = card;
    // const cardCtrl = this.form.get('cardInfo');
    // if (cardCtrl) {
    //   cardCtrl.setValue({
    //     stripeCustomerId: card.customerStripId,
    //     stripeCardId: card.creditCardId,
    //     cardNo: card.number,
    //     cardAmount: 0,
    //     expMonth: card.expMonth,
    //     expYear: card.expYear
    //   } as CardInfo);
    // }
  }

  setSelectedCardInfo(card: BillingCard): void {
    this.selectedCard = card;
    const cardCtrl = this.form.get('cardInfo');
    if (cardCtrl) {
      cardCtrl.setValue({
        stripeCustomerId: card.customerStripId,
        stripeCardId: card.creditCardId,
        cardNo: card.number,
        cardAmount: 0,
        expMonth: card.expMonth,
        expYear: card.expYear
      } as CardInfo);
    }
  }

  resetSelectedCardInfo(): void {
    this.selectedCard = null;
    this.form.get('cardInfo')?.setValue(null);
    if (this.billingComponentRef) {
      this.billingComponentRef.cardForm.reset();
      this.billingComponentRef.selectedCardItem = {} as BillingCard;
    }
  }

  checkCardExpiryForTip(card: BillingCard): void {
    const model = {
      expMonth: card.expMonth,
      expYear: card.expYear,
      orderDate: this.orderDate,
      orderStatus: OrderStatusType.upcoming
    }
    this.sub$.add(
      this.cardService.getIsCardExpired(model)
        .subscribe({
          next: (res) => {
            if (res?.data) {
              this.resetSelectedCardInfo();
            }
            this.spinnerService.hideSpinner();
          }, error: (err) => {
            if (err?.message?.message) {
              this.alertService.error(err.message.message);
            }
            this.spinnerService.hideSpinner();
            this.resetSelectedCardInfo();
          }
        })
    );
  }

  applyCoupon(name?: string): void {
    if (this.cart && this.userId) {
      const userData = JSON.parse(this.tokenService.getLoggedInDetail());
      const payload: CouponPayload = {
        cartId: this.cart.id,
        customerId: this.userId,
        isWallet: this.useWallet,
        orderTotalAmount: this.cart.totalAmount,
        email: userData.email ? userData.email : '',
      };

      if (this.coupon) {
        payload.couponCode = this.coupon;
      }
      if (this.giftCard) {
        payload.giftCode = this.giftCard;
      }

      payload.isWallet = this.useWallet;
      this.spinnerService.showSpinner();

      this.sub$.add(
        this.cartService.applyCoupon(payload)
          .pipe(finalize(() => this.spinnerService.hideSpinner()))
          .subscribe({
            next: (data) => {
              if (data) {
                const {
                  coupon,
                  wallet,
                  giftCard,
                  orderTotalAmount,
                  amountAfterDiscount,
                  serviceFee
                } = data;

                if (coupon) {
                  this.isCouponApplied = true;
                  this.isInvalidCoupon = false;
                  const couponCtrl = this.form.get('couponInfo');
                  if (couponCtrl) {
                    couponCtrl.setValue({
                      couponId: coupon.id,
                      couponCode: this.coupon,
                      couponDiscount: coupon.redeemAmount,
                    } as CouponInfo);
                    this.couponDiscount = coupon.redeemAmount;
                  }
                  // if (this.couponComponentRef) {
                  //   this.couponComponentRef.giftCardCtrl.disable();
                  // }
                }

                if (giftCard) {
                  this.isGiftCardApplied = true;
                  this.isInvalidGiftCard = false;
                  const giftCtrl = this.form.get('giftInfo');
                  if (giftCtrl) {
                    giftCtrl.setValue({
                      giftCardId: giftCard.id,
                      giftCode: this.giftCard,
                      giftCardDiscount: giftCard.redeemAmount,
                    } as GiftCardInfo);
                    this.giftCardDiscount = giftCard.redeemAmount;
                    this.giftCardRemaining = giftCard.remainingAmount;
                  }
                  // if (this.couponComponentRef) {
                  //   this.couponComponentRef.couponCtrl.disable();
                  // }
                }

                const walletCtrl = this.form.get('cGWalletInfo');
                if (walletCtrl) {
                  if (wallet) {
                    walletCtrl.setValue({
                      amount: wallet.redeemAmount
                    } as WalletInfo);
                  } else {
                    walletCtrl.setValue({ amount: 0 });
                  }
                }

                const amountCtrl = this.form.get('amount');
                if (amountCtrl) {
                  amountCtrl.setValue(orderTotalAmount);
                }

                const rAmountCtrl = this.form.get('remainingAmount');
                if (rAmountCtrl) {
                  rAmountCtrl.setValue(amountAfterDiscount+serviceFee);
                }
              }
            },
            error: (err) => {
              if (err?.message?.messageType === 3) {
                const errorMessage = err.message.message.toLowerCase();
                if (errorMessage.includes('gift')) {
                  this.isInvalidGiftCard = true;
                }
                if (errorMessage.includes('coupon')) {
                  this.isInvalidCoupon = true;
                  this.isCouponApplied = false;
                }
                this.alertService.error(err.message.message);
              }
            },
          })
      );
    }
  }

  onCouponChanges(ev: CouponChangeEvent): void {
    const { type, value, name } = ev;

    if (type.includes('add')) {
      if (type === 'add_coupon') {
        this.coupon = value;
      } else if (type === 'add_gift_card') {
        this.giftCard = value;
      }
      this.applyCoupon(name);
    } else if (type.includes('update')) {
      if (type === 'update_coupon') {
        this.coupon = value;
        if (!value) {
          this.isInvalidCoupon = false;
        }
      } else if (type === 'update_gift_card') {
        this.giftCard = value;
        if (!value) {
          this.isInvalidGiftCard = false;
        }
      }
    } else if (type.includes('del')) {
      if (type === 'del_coupon') {
        this.coupon = '';
        this.isCouponApplied = false;
        const couponCtrl = this.form.get('couponInfo');
        couponCtrl?.setValue(null);
        const rAmountCtrl = this.form.get('remainingAmount');
        rAmountCtrl?.setValue(rAmountCtrl.value + this.couponDiscount);
        this.couponDiscount = 0;
      } else if (type === 'del_gift_card') {
        this.giftCard = '';
        this.isGiftCardApplied = false;
        const giftCtrl = this.form.get('giftInfo');
        giftCtrl?.setValue(null);
        const rAmountCtrl = this.form.get('remainingAmount');
        rAmountCtrl?.setValue(rAmountCtrl.value + this.giftCardDiscount);
        this.giftCardDiscount = 0;
        this.giftCardRemaining = 0;
      }
      this.applyCoupon(name);
    }
  }

  onWalletChange(val: boolean): void {
    const walletCtrl = this.form.get('cGWalletInfo');
    this.useWallet = val;
    if (walletCtrl) {
      if (val) {
        walletCtrl.setValue({
          amount: this.getReedeemableWalletAmount()
        } as WalletInfo);
      } else {
        walletCtrl.setValue(null);
      }
    }

    this.applyCoupon();
  }

  onTipChange(percentage: number): void {
    const amountCtrl = this.form.get('amount');
    const tipPercentageCtrl = this.form.get('tipPercentage');
    const tipCtrl = this.form.get('tipAmount');
    if (tipCtrl && tipPercentageCtrl && amountCtrl && this.cart) {
      tipPercentageCtrl.setValue(percentage);
      const tipAmount = calucateTipAmount(percentage, this.cart.totalItemAmount, this.cart.serviceStyleAmount);
      tipCtrl.setValue(tipAmount);
      this.tipAdded = tipAmount ? true : false;
      if (this.selectedCard) {
        this.checkCardExpiryForTip(this.selectedCard);
      }
    }
  }

  getReedeemableWalletAmount(): number {
    return Math.min(this.remainingCartAmount, this.cgWallet);
  }

  get cardCtrl() {
    return this.form.get('cardInfo');
  }

  get couponCtrl() {
    return this.form.get('couponInfo');
  }

  isOnlyGiftCardInCart(cart: Cart): boolean {
    return cart.basketDetails.length === 0 && cart.comboItemList.length === 0 && cart.mealPrepCollection.length === 0 && cart.basketGiftDetailModel.length > 0;
  }


  ngOnDestroy(): void {
    this.sub$.unsubscribe();
  }
}
