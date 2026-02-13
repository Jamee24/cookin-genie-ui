import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators, } from '@angular/forms';
import { Router } from '@angular/router';
import { Guid } from 'guid-typescript';
import * as moment from 'moment';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { takeUntil } from 'rxjs/internal/operators/takeUntil';
import { Subject } from 'rxjs/internal/Subject';
import { ApplicationRuleType, DiscountTypes, ManageOrderService, NumericDirective, } from '@cookingenie/utility';
import Swal from 'sweetalert2';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { NgxMaskDirective, NgxMaskPipe, provideNgxMask } from 'ngx-mask';

@Component({
  selector: 'app-checkout-dialog',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, NumericDirective, MatFormFieldModule, MatInputModule, MatSelectModule, NgxMaskDirective, NgxMaskPipe],
  providers: [provideNgxMask()],
  templateUrl: './checkout-dialog.component.html',
  styleUrl: './checkout-dialog.component.scss',
})
export class CheckoutDialogComponent implements OnInit, OnDestroy {
  nPass = false;
  @Output() emitCloseEvent = new EventEmitter();
  @Input() orderModel: any;
  @Input() cardCollection: any = [];
  @Input() customerData: any;
  @Input() calculationPayload: any;
  @Input() serviceFeePercent!:number;
  public obj = { apiCalled: false, isClose: false };
  minimumOrderValue = 0;
  public totalAmount: any = 0;
  public paymentAmount = 0;
  public tipAmount = 0;
  public showOtherPaymentOption = true;
  public discountTypes = DiscountTypes;
  public paymentType = 0;
  public payButtonDisabled = false;
  public orderAmount: number = 0;
  public serviceFee=0;
  // public amountAfterDiscount: number = 0;
  public giftCardAmount: number = 0;
  public giftCardRemainingAmount: number = 0;
  public giftCardRedeemAmount: number = 0;
  public couponMessage: string = '';
  public couponRedeemAmount: number = 0;
  public walletModel: boolean = false;
  public walletRedeemAmount: number = 0;
  public walletRemainingAmount: number = 0;
  public walletAvailableAmount: number = 0;

  // CG WALLET VARIABLES
  public cgWalletModel = false;
  public walletStatsModel = {
    cashWallet: 0,
    pending: 0,
    success: 0,
  };
  // GIFT CARD VARIABLES
  public dynamicGiftForm!: FormGroup;
  public giftCardModal = false;
  public showGiftDetail = false;
  public giftDataModel = {
    giftPrice: 0,
    giftredemptamt: 0,
    remainingAmount: 0,
  };
  public giftSubmit = false;
  public giftCartMessage = '';
  public giftCartFailedMessage = '';
  public giftId: any = null;
  public hideGiftCertificateHtml = false;

  // COUPON CODE VARIABLES
  public dynamicCouponForm!: FormGroup;
  public couponCodeModel = false;
  public couponApplied = false;
  public appliedmenuItemNames: any = null;
  public discountApplied = 0;
  public notApplicableMessage: any = '';
  public notApplicable = false;
  public applicateRuleCouponType: any;
  public couponDiscountValue = 0;
  public discountType: any;
  public minValue: any;
  public couponCode: any;
  public couponId: any = '';
  public couponDiscountredem = 0;
  public hideCouponHtml = false;

  // CARDS VARIALBES
  public submitted = false;
  public dynamicSelectedCardForm!: FormGroup;
  public dynamicCardForm!: FormGroup;
  public addNewCardToggle = false;
  public months = [];
  public years = [];
  public isCardExpired = false;

  private ngUnsubscribe$ = new Subject();

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private manageOrderService: ManageOrderService,
    private alertService: ToastrService,
    private spinner: NgxSpinnerService
  ) {
    localStorage.removeItem('gift');
    localStorage.removeItem('couponApplied');
    localStorage.removeItem('CGWallet');
  }

  ngOnInit(): void {
    this.createDynamicGiftFrom();
    this.createDynamicCouponForm();
    this.createDynamicSelectedCardForm();
    this.getMonths();
    this.getyears();
    if (this.orderModel && this.orderModel.customerId != Guid.EMPTY) {
      this.paymentAmount = this.orderModel.amount + this.orderModel.serviceStyleAmount;
      this.tipAmount = this.orderModel.tipAmount;
      this.totalAmount = this.orderModel.amount + this.orderModel.serviceStyleAmount;
      this.getCGWalletStatus();
      this.GetMinimumOrderValue();
    }

    if (this.cardCollection && this.cardCollection.length == 0) {
      this.toggleAddNewCardForm();
    }
    this.calculationPayload.isWallet = false;
    this.calculationPayload.giftCode = '';
    this.calculationPayload.couponCode = '';

    this.paymentCalculation();
  }

  get couponCodeDiscount() {
    if (localStorage.getItem('couponApplied') != null) {
      return JSON.parse(localStorage.getItem('couponApplied'));
    } else {
      return 0;
    }
  }
  // get giftCardAmount() {
  //   if (localStorage.getItem('gift') != null) {
  //     return JSON.parse(localStorage.getItem('gift'));
  //   } else {
  //     return 0;
  //   }
  // }
  get getCGWalletAmount() {
    if (localStorage.getItem('CGWallet') != null) {
      return Number(localStorage.getItem('CGWallet'));
    } else {
      return 0;
    }
  }

  createDynamicGiftFrom(): void {
    this.dynamicGiftForm = this.fb.group({
      GiftCode: ['', Validators.required],
    });
  }
  createDynamicCouponForm(): void {
    this.dynamicCouponForm = this.fb.group({
      CouponCode: ['', Validators.required],
    });
  }
  createDynamicSelectedCardForm(): void {
    this.dynamicSelectedCardForm = this.fb.group({
      selectedCard: ['', Validators.required],
    });
  }
  initAddCardForm(): void {
    this.dynamicCardForm = this.fb.group({
      number: ['', Validators.required],
      cardName: ['', [Validators.required, Validators.pattern('^[a-zA-Z]+$')]],
      expYear: ['', Validators.required],
      expMonth: ['', Validators.required],
      cvc: [
        '',
        [Validators.required, Validators.minLength(3), Validators.maxLength(4)],
      ],
      addressZipCode: ['', [Validators.pattern(/^\d{5}$/)]],
      userId: [null],
    });
  }
  getMonths(): void {
    const monthArr = moment.months();
    if (monthArr && monthArr.length > 0) {
      monthArr.forEach((x, i) => {
        const obj = {
          text: x,
          value: i + 1,
        };
        this.months.push(obj);
      });
    }
  }
  getyears(): void {
    const min = new Date().getFullYear();
    const max = min + 9;
    const years = [];
    for (let i = min; i <= max; i++) {
      const obj = {
        text: i,
        value: Number(i),
      };
      years.push(obj);
    }
    this.years = years;
  }

  closeComponent(): void {
    this.emitCloseEvent.emit(this.obj);
  }

  // CH WALLET RELATED FUNCTIONS
  getCGWalletStatus(): void {
    this.manageOrderService
      .GetReferralStats(this.orderModel.customerId)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        if (res) {
          this.walletStatsModel = res.data;
          if (this.walletStatsModel.cashWallet > 0) {
            this.cgWalletModel = true;
            // this.calculateCGWallet();
          }
        }
      });
  }

  calculateCGWallet(): void {
    if (this.walletStatsModel.cashWallet > 0) {
      const totalWalletAmount = this.walletStatsModel.cashWallet;
      let paymentAmount = 0;
      let walletRedeemAmount = 0;
      // const totalGiftCouponAmount = this.giftCardAmount + this.couponCodeDiscount;
      const totalGiftCouponAmount = this.couponCodeDiscount;

      if (this.totalAmount - totalGiftCouponAmount - totalWalletAmount > 0) {
        paymentAmount = this.totalAmount - totalGiftCouponAmount - totalWalletAmount;
        // this.paymentAmount = paymentAmount;
      } else {
        paymentAmount = 0;
        // this.paymentAmount = paymentAmount;
      }

      walletRedeemAmount = Math.abs(this.totalAmount - totalGiftCouponAmount - paymentAmount);
      localStorage.setItem('CGWallet', walletRedeemAmount.toString());
      if (this.orderAmount === 0) {
        this.dynamicSelectedCardForm.patchValue({
          selectedCard: '',
        });
        this.showOtherPaymentOption = false;
      } else {
        this.showOtherPaymentOption = true;
      }
    }
  }

  // GIFT DISCOUNT RELATED FUNCTIONS
  giftCardSelect(event: any): void {
    if (event.target.checked) {
      this.giftCardModal = true;
      this.showGiftDetail = false;
      this.dynamicSelectedCardForm.patchValue({
        selectedCard: '',
      });
    } else {
      this.hideCouponHtml = false;
      this.giftCardModal = false;
      this.disableGiftValues();
    }
  }
  validateGift() {
    this.giftSubmit = true;
    if (this.dynamicGiftForm.valid) {
      this.calculateGiftValue();
    } else {
      this.dynamicGiftForm.markAllAsTouched();
      return;
    }
  }

  useWallet() {
    if (this.orderAmount > 0 && this.walletModel) {
      this.calculationPayload.isWallet = true;
      this.manageOrderService
        .orderPaymentCalculation(this.calculationPayload)
        .pipe(takeUntil(this.ngUnsubscribe$))
        .subscribe((result) => {
          if (result?.data) {
            this.walletAvailableAmount = result?.data?.wallet?.value;
            this.walletRedeemAmount = result?.data?.wallet?.redeemAmount;
            this.walletRemainingAmount = result?.data?.wallet?.remainingAmount;
            if (result?.data?.coupon) {
              this.couponRedeemAmount = result?.data?.coupon?.redeemAmount;
            }
            if (result?.data?.giftCard) {
              this.giftCardRedeemAmount = result?.data?.giftCard?.redeemAmount;
            }
          }
        });
    } else {
      this.calculationPayload.isWallet = false;
      this.walletAvailableAmount = 0;
      this.walletRedeemAmount = 0;
      this.walletRemainingAmount = 0;
    }
  }

  calculateGiftValue(): void {
    if (this.orderAmount > 0) {
      if (this.dynamicGiftForm.controls['GiftCode'].value != '') {
        this.calculationPayload.giftCode = this.dynamicGiftForm.controls['GiftCode'].value;
        this.manageOrderService
          .orderPaymentCalculation(this.calculationPayload)
          .pipe(takeUntil(this.ngUnsubscribe$))
          .subscribe({
            next:(result) => {
            if (result?.data) {
              // this.orderAmount = result?.data?.orderTotalAmount;
              // this.amountAfterDiscount = result?.data?.amountAfterDiscount;
              this.giftCardAmount = result?.data?.giftCard?.amountLeft;
              this.giftCardRemainingAmount = result?.data?.giftCard?.remainingAmount;
              this.giftCardRedeemAmount = result?.data?.giftCard?.redeemAmount;
              this.showGiftDetail = true;
              this.giftCartMessage = result?.data?.giftCard?.successMessage;
              this.giftId = result?.data?.giftCard?.id;
              this.giftCartFailedMessage = '';
              this.hideCouponHtml = true;
              this.calculateCGWallet();
            }
           },error:() => {
              this.giftCartMessage = '';
              this.giftCartFailedMessage = 'Invalid Gift Card.';
              this.showGiftDetail = false;
            }
          });
      } else {
        this.giftCartMessage = '';
        this.showGiftDetail = false;
        localStorage.removeItem('gift');
        if (!this.giftCardModal) {
          this.giftCardModal = false;
          this.giftId = null;
          this.giftDataModel.giftredemptamt = 0;
          this.giftDataModel.remainingAmount = 0;
          this.giftDataModel.giftPrice = 0;
        }
      }
    }
  }

  removeGiftCard() {
    this.hideCouponHtml = false;
    this.disableGiftValues();
  }

  disableGiftValues(): void {
    this.showGiftDetail = false;
    this.giftCardModal = false;
    localStorage.removeItem('gift');
    this.dynamicGiftForm.patchValue({ GiftCode: '' });
    this.giftId = null;
    this.giftCardAmount = 0;
    this.giftCardRedeemAmount = 0;
    this.giftCardRemainingAmount = 0;
    this.calculationPayload.giftCode = null;
    // this.ApplyBtn = 'Apply';
    this.showOtherPaymentOption = true;
    this.giftCartMessage = '';
    this.giftCartFailedMessage = '';
    this.calculateCGWallet();
  }

  // COUPON DISCOUNT FUNCTIONS
  onCouponCodeSelect(event: any) {
    if (event.target.checked) {
      this.dynamicSelectedCardForm.patchValue({ selectedCard: '' });
    } else {
      this.couponApplied = false;
      this.showOtherPaymentOption = true;
      this.dynamicCouponForm.reset();
      this.applicateRuleCouponType = 0;
      this.notApplicable = false;
      this.orderModel.cartInfo.forEach((x) => {
        x.price = x.price + x.discountPrice;
        x.discountPrice = 0;
      });
      this.paymentAmount = this.orderModel.amount + this.orderModel.serviceStyleAmount;
      this.couponCode = '';
      this.couponId = '';
      this.giftDataModel.giftredemptamt = 0;
      this.hideGiftCertificateHtml = false;
      localStorage.removeItem('couponApplied');
      this.calculateGiftValue();
      this.calculateCGWallet();
    }
  }
  checkCouponCodeExists(userInput = false) {
    if (this.dynamicCouponForm.invalid && userInput) {
      this.dynamicCouponForm.markAllAsTouched();
      return;
    }
    if (this.orderAmount > 0) {
      this.calculateCouponDiscount(
        this.dynamicCouponForm.controls['CouponCode'].value
      );
    } else {
      this.notApplicable = true;
      this.notApplicableMessage =
        "Can't apply coupon code as PAY Amount is zero.";
    }
  }
  calculateCouponDiscount(code: any): void {
    this.calculationPayload.couponCode = code;
    this.manageOrderService
      .orderPaymentCalculation(this.calculationPayload)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        if (result?.data) {
          this.couponApplied = true;
          this.notApplicable = false;
          this.couponCodeModel = true;
          this.couponId = result?.data?.coupon?.id;
          this.couponMessage = result?.data?.coupon?.successMessage;
          this.couponRedeemAmount = result?.data?.coupon?.redeemAmount;
          this.giftCardModal = false;
          this.dynamicGiftForm.reset();
          this.hideGiftCertificateHtml = true;
          if (this.orderAmount + this.tipAmount === 0) {
            this.dynamicSelectedCardForm.patchValue({ selectedCard: '' });
            this.showOtherPaymentOption = false;
          } else {
            this.showOtherPaymentOption = true;
          }
          this.calculateCGWallet();
        } else {
          this.notApplicable = true;
          this.notApplicableMessage = 'Invalid coupon code.';
        }
      });
  }
  checkAppliedRule(apiResult: any): boolean {
    let result = false;
    if (apiResult.applicationRuleType == ApplicationRuleType[0].id && apiResult.maxUtilizeCount <= apiResult.maxUseCount && apiResult.userCount <= apiResult.maxUserCount) {
      result = true;
    } else if (apiResult.applicationRuleType == ApplicationRuleType[2].id && apiResult.maxUtilizeCount <= apiResult.maxUseCount && apiResult.userCount <= apiResult.maxUserCount && apiResult.genies.indexOf(this.orderModel.cartHeaderInfo.GenieId) != -1) {
      result = true;
    } else if (apiResult.applicationRuleType == ApplicationRuleType[1].id && apiResult.maxUtilizeCount <= apiResult.maxUseCount && apiResult.userCount <= apiResult.maxUserCount &&
      this.checkDishExists(apiResult.items, apiResult.discountType, apiResult.discountValue)
    ) {
      result = true;
    }
    return result;
  }

  checkDishExists(items: any, discountType: any, discountValue: any): boolean {
    let itemExists = false;
    this.appliedmenuItemNames = null;
    this.discountApplied = 0;
    this.orderModel.cartInfo.forEach((x: any) => {
      if (items.indexOf(x.menuItemId) != -1 && x.discountPrice == 0) {
        itemExists = true;
        x.discountPrice = discountType == this.discountTypes[0].id ? discountValue : (x.price / 100) * discountValue;
        /* x.price = x.price - x.discountPrice;*/
        this.discountApplied += x.discountPrice;
        if (this.appliedmenuItemNames == null) {
          this.appliedmenuItemNames = '';
          this.appliedmenuItemNames = x.menuItemName;
        } else {
          this.appliedmenuItemNames = this.appliedmenuItemNames + ', ' + x.menuItemName;
        }
      }
    });
    return itemExists;
  }
  removeAppliedCoupon(): void {
    this.hideGiftCertificateHtml = false;
    this.couponApplied = false;
    this.couponCodeModel = false;
    this.showOtherPaymentOption = true;
    this.notApplicable = false;
    this.dynamicCouponForm.reset();
    // this.amountAfterDiscount = 0;
    this.calculationPayload.couponCode = null;
    this.couponRedeemAmount = 0;
    this.couponMessage = '';
    this.couponCode = '';
    this.couponId = '';
    this.notApplicable = false;
    localStorage.removeItem('couponApplied');
    this.calculateCGWallet();
    this.alertService.success('Coupon has been removed successfully!');
  }

  GetMinimumOrderValue() {
    this.manageOrderService
      .GetMinimumOrderValue(this.orderModel.cartHeaderInfo.GenieId)
      .subscribe((result) => {
        this.minimumOrderValue = result?.data;
      });
  }
  // CARDS RELATED
  removeSpaceFromCardName(str: string) {
    const s = str.replace(/\s/g, '').toLowerCase();
    return `./assets/images/icons/cards/${s}.svg`;
  }
  toggleAddNewCardForm(): void {
    this.initAddCardForm();
    this.addNewCardToggle = !this.addNewCardToggle;
  }

  onCardSelection(card: any): void {
    
    if (this.tipAmount > 0) {
      const model = {
        expMonth: card.expMonth,
        expYear: card.expYear,
        orderDate: this.orderModel.cartHeaderInfo.AvaliablityDate,
        orderStatus: 22
      }
      this.spinner.show();
      this.manageOrderService.getIsCardExpired(model)
        .pipe(takeUntil(this.ngUnsubscribe$))
        .subscribe({
          next: (res: any) => {
            if (res) {
              this.isCardExpired = res.data;
            }
            if(!this.isCardExpired && this.addNewCardToggle){
              this.proceedToPayment();
            }
            else{
              this.spinner.hide();
            }
          }, error: (err) => {
            this.isCardExpired=true; 
            this.dynamicSelectedCardForm.patchValue({
              selectedCard: '',
            });
            if(this.addNewCardToggle){
              this.manageOrderService
        .getCustomerCard(this.orderModel.customerId)
        .pipe(takeUntil(this.ngUnsubscribe$))
        .subscribe((result) => {
          this.cardCollection = result?.data;
          this.addNewCardToggle=false;
          this.payButtonDisabled=false;
          this.spinner.hide();
          if (err?.message?.message) {
            this.alertService.error(err.message.message);
          }
        });
            }
            else{
              this.spinner.hide();
              if (err?.message?.message) {
                this.alertService.error(err.message.message);
              }
            }        
          }
            });
      // if (this.isCardExpired) {
      //   this.dynamicSelectedCardForm.patchValue({
      //     selectedCard: '',
      //   });
      //   this.dynamicCardForm.markAllAsTouched();
      // }
    }

  }

  // Create Order Function
  createOrder(): void {
    this.payButtonDisabled = true;
    if (this.orderModel.amount < this.minimumOrderValue) {
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: 'Minimum order value should be equal or greater than $' + this.minimumOrderValue + '.00',
        allowOutsideClick: false,
        allowEscapeKey: false,
      }).then((result) => {
        this.payButtonDisabled = false;
        return;
      });
      this.payButtonDisabled = false;
      return;
    } else {
      this.validateOrderValue();
    }
  }
  validateOrderValue() {
    this.paymentAmount = this.totalAmount + this.tipAmount - ((this.giftCardRedeemAmount) + (this.couponRedeemAmount) + (this.walletRedeemAmount));
    if (this.paymentAmount > 0) {
      if ((this.cardCollection.length == 0 || this.addNewCardToggle == true) && this.paymentType == 0) {
        if (this.dynamicCardForm.invalid) {
          this.dynamicCardForm.markAllAsTouched();
          if (this.cardCollection.length > 0 && !this.addNewCardToggle) {
            Swal.fire({
              icon: 'error',
              title: 'Oops...',
              text: 'Please select from the card list.',
              allowOutsideClick: false,
              allowEscapeKey: false,
            }).then((result) => {
              if (result.value) {
                this.payButtonDisabled = false;
                return true;
              }
            });
            return;
          } else {
            Swal.fire({
              icon: 'error',
              title: 'Oops...',
              text: 'Please provide card details.',
              allowOutsideClick: false,
              allowEscapeKey: false,
            }).then((result) => {
              if (result.value) {
                this.payButtonDisabled = false;
                return true;
              }
            });
          }
          return true;
        } else {
          this.spinner.show();
          this.dynamicCardForm.patchValue({
            userId: this.orderModel.customerId,
          });
          this.manageOrderService
            .addCard(this.dynamicCardForm.value)
            .pipe(takeUntil(this.ngUnsubscribe$))
            .subscribe({
              next: (result) => {
              if (!result?.data?.item2) {
                this.spinner.hide();
                this.submitted = true;
                Swal.fire({
                  icon: 'error',
                  title: 'Oops...',
                  text: result?.data?.item1,
                  allowOutsideClick: false,
                  allowEscapeKey: false,
                }).then((result) => {
                  this.payButtonDisabled = false;
                });
                return true;
              } else {
                this.dynamicSelectedCardForm.patchValue({
                  selectedCard: result?.data?.item3,
                });
                if(this.tipAmount>0){
                  this.onCardSelection(this.dynamicCardForm.value);
                }
                else{
                  this.dynamicCardForm.reset();
                  this.proceedToPayment();
                }              
                
              }
            },error: (err) =>{
              this.spinner.hide();
              this.payButtonDisabled=false;
            }});
        }
      } else if ((this.cardCollection.length > 0 || this.addNewCardToggle == true) && this.paymentType == 0) {
        if (this.dynamicSelectedCardForm.invalid) {
          Swal.fire({
            icon: 'error',
            title: 'Oops...',
            text: 'Please select from the card list.',
            allowOutsideClick: false,
            allowEscapeKey: false,
          }).then((result) => {
            if (result.value) {
              this.payButtonDisabled = false;
              return true;
            }
          });
          return;
        } else {
          this.spinner.show();
          this.proceedToPayment();
        }
      } else {
        this.spinner.show();
        this.proceedToPayment();
      }
    } else {
      this.spinner.show();
      this.proceedToPayment();
    }
  }
  proceedToPayment(): void {
    let cardInfo = null;
    if (this.paymentAmount <= 0 || this.paymentType == 1) {
      cardInfo = null;
    } else {
      cardInfo = {
        stripeCardId: this.dynamicSelectedCardForm.value.selectedCard.id,
        stripeCustomerId: this.dynamicSelectedCardForm.value.selectedCard.customerStripId,
        cardNo: this.dynamicSelectedCardForm.value.selectedCard.number,
        cardAmount: this.paymentAmount,
      };
    }
    const PaymentModel = {
      dietaryInstruction: this.orderModel.dietaryInstruction,
      IsDietaryAccepted: this.orderModel.isDietaryAccepted ? true : false,
      DietaryRestrictionCollection: this.orderModel.dietaryRestrictionCollection,
      amount: this.orderModel.amount + this.orderModel.serviceStyleAmount,
      tipAmount: this.orderModel.tipAmount,
      cardInfo: cardInfo,
      cartInfo: {
        cartItem: [...this.orderModel.cartInfo, ...this.orderModel.cartcomboInfo, ...this.orderModel.cartMealPrepInfo,],
        cartId: Guid.EMPTY,
      },
      cartHeaderInfo: this.orderModel.cartHeaderInfo,
      systemInfo: null,
      giftInfo: {
        giftCardId: this.giftId === null ? Guid.EMPTY : this.giftId,
        giftCardDiscount: this.giftCardRedeemAmount,
        giftCode: this.giftId == null ? null : this.dynamicGiftForm.controls['GiftCode'].value,
      },
      couponInfo: {
        couponDiscount: this.couponRedeemAmount,
        couponCode: this.couponId ? this.dynamicCouponForm.controls['CouponCode'].value : null,
        couponId: this.couponId === '' ? Guid.EMPTY : this.couponId,
      },
      cgWalletInfo: {
        amount: this.walletRedeemAmount ? this.walletRedeemAmount : 0,
      },
      customerId: this.orderModel.customerId,
      isPayLater: this.paymentType == 1 && this.paymentAmount > 0 ? true : false,
      serviceTypeId: this.orderModel.serviceTypeId,
      serviceStyleAmount: this.orderModel.serviceStyleAmount,
      ServiceStylePortion: this.orderModel.serviceStylePortion,
    };
    this.manageOrderService.createOrder(PaymentModel).pipe(takeUntil(this.ngUnsubscribe$)).subscribe({
      next: (result) => {
        if (result?.data?.isOrderCreated) {
          localStorage.removeItem('gift');
          localStorage.removeItem('couponApplied');
          localStorage.removeItem('CGWallet');
          this.alertService.success('You have successfully placed order(#' + result?.data?.orderNo + ') for customer ' + this.customerData.customerName + '.');
          sessionStorage.setItem('generateOrder', moment().format('MM/DD/YYYY h:mm:ss a'));
          this.payButtonDisabled = false;
          this.spinner.hide();
          setTimeout(() => {
            this.router.navigate(['/orders']);
          }, 1000);
          return true;
        } else {
          this.spinner.hide();
          Swal.fire({
            icon: 'error',
            title: 'Oops...',
            text: result?.data?.responseMessage,
            allowOutsideClick: false,
            allowEscapeKey: false,
          }).then((result) => {
            if (result.value) {
              this.payButtonDisabled = false;
              return true;
            }
          });
          return true;
        }
      }, error: (err) => {
        this.spinner.hide();
        if (err?.message?.message) {
          this.alertService.error(err.message.message);
        }
        this.payButtonDisabled = false;
        this.dynamicSelectedCardForm.patchValue({
          selectedCard: '',
        });
      },
    });
    // .subscribe((result) => {
    //   if (result?.data?.isOrderCreated) {
    //     localStorage.removeItem('gift');
    //     localStorage.removeItem('couponApplied');
    //     localStorage.removeItem('CGWallet');
    //     this.alertService.success('You have successfully placed order(#' + result?.data?.orderNo + ') for customer ' + this.customerData.customerName + '.');
    //     sessionStorage.setItem('generateOrder', moment().format('MM/DD/YYYY h:mm:ss a'));
    //     this.payButtonDisabled = false;
    //     this.spinner.hide();
    //     setTimeout(() => {
    //       this.router.navigate(['/orders']);
    //     }, 1000);
    //     return true;
    //   } else {
    //     this.spinner.hide();
    //     Swal.fire({
    //       icon: 'error',
    //       title: 'Oops...',
    //       text: result?.data?.responseMessage,
    //       allowOutsideClick: false,
    //       allowEscapeKey: false,
    //     }).then((result) => {
    //       if (result.value) {
    //         this.payButtonDisabled = false;
    //         return true;
    //       }
    //     });
    //     return true;
    //   }
    // });
  }

  paymentCalculation() {    
    this.calculationPayload.orderTotalAmount+=this.orderModel.serviceStyleAmount;    
    this.manageOrderService.orderPaymentCalculation(this.calculationPayload).pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        if (result?.data) {
          this.orderAmount = result?.data?.orderTotalAmount;
          this.serviceFee=result?.data?.serviceFee;
          // this.amountAfterDiscount = result?.data?.amountAfterDiscount;
        }
      });
  }

  // ON DESTROY EVENT
  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
    localStorage.removeItem('gift');
    localStorage.removeItem('couponApplied');
    localStorage.removeItem('CGWallet');
  }
}

