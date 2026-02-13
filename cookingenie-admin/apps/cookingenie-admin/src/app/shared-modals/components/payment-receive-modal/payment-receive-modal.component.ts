import {
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
} from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import { Guid } from 'guid-typescript';
import * as moment from 'moment';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { takeUntil } from 'rxjs/internal/operators/takeUntil';
import { Subject } from 'rxjs/internal/Subject';
import { ManageOrderService, ApplicationRuleType, DiscountTypes } from '@cookingenie/utility';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-payment-receive-modal',
  templateUrl: './payment-receive-modal.component.html',
  styleUrls: ['./payment-receive-modal.component.scss'],
})
export class PaymentReceiveModalComponent implements OnInit {
  @Output() emitCloseEvent = new EventEmitter();
  @Input() orderModel: any;
  @Input() orderData: any;
  public obj = { apiCalled: false, isClose: false };
  public cardCollection: any = [];

  public totalAmount: any = 0;
  public paymentAmount = 0;
  public showOtherPaymentOption: boolean = true;
  public discountTypes = DiscountTypes;
  public paymentType = 0;
  public payButtonDisabled = false;

  // CG WALLET VARIABLES
  public cgWalletModel = false;
  public walletStatsModel = {
    cashWallet: 0,
    pending: 0,
    success: 0,
  };
  public _cgWalletRedeemAmount = 0;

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
  public hideGiftCertificateHtml: boolean = false;

  // COUPON CODE VARIABLES
  public dynamicCouponForm!: FormGroup;
  public couponCodeModel = false;
  public couponApplied: boolean = false;
  public appliedmenuItemNames: any = null;
  public discountApplied: number = 0;
  public notApplicableMessage: any = '';
  public notApplicable: boolean = false;
  public applicateRuleCouponType: any;
  public couponDiscountValue = 0;
  public discountType: any;
  public minValue: any;
  public couponCode: any;
  public couponId: any = '';
  public couponDiscountredem: number = 0;
  public hideCouponHtml: boolean = false;

  // CARDS VARIALBES
  public submitted = false;
  public dynamicSelectedCardForm!: FormGroup;
  public dynamicCardForm!: FormGroup;
  public addNewCardToggle = false;
  public months = [];
  public years = [];

  private ngUnsubscribe$ = new Subject();

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private manageOrderService: ManageOrderService,
    private alertService: ToastrService,
    private spinner: NgxSpinnerService
  ) // private paymentService: PaymentService,
  // private referralService: ReferralService,
  // private couponService: CouponService,
  // private userprofileMicroService: UserprofileMicroService,

  {
    localStorage.removeItem('gift');
    localStorage.removeItem('couponApplied');
    localStorage.removeItem('CGWallet');
  }

  ngOnInit(): void {
    this.initAddCardForm();
    this.createDynamicGiftFrom();
    this.createDynamicCouponForm();
    this.createDynamicSelectedCardForm();
    this.getMonths();
    this.getyears();

    this.getOrderDetail();

    // if (this.orderData) {
    //   this.getCustomerCard(this.orderData.customerId);
    //   if (this.orderData.giftCardDiscount > 0) {
    //     localStorage.setItem(
    //       'gift',
    //       this.orderData.giftCardDiscount.toString()
    //     );
    //   }
    //   if (this.orderData.couponDiscount > 0) {
    //     localStorage.setItem(
    //       'couponApplied',
    //       this.orderData.couponDiscount.toString()
    //     );
    //   }
    //   if (this.orderData.cgWallet > 0) {
    //     this._cgWalletRedeemAmount = this.orderData.cgWallet;
    //   }
    // }

    // if (this.orderModel && this.orderModel.genieId != Guid.EMPTY) {
    //   this.paymentAmount = this.orderModel.amount;
    //   this.totalAmount = this.orderModel.amount;
    //   this.getCGWalletStatus();
    // }
  }

  getOrderDetail(): void {
    this.manageOrderService.GetOrderDetail(this.orderModel.orderId)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        if (res) {
          this.orderData = res.data;
          if (this.orderData) {
            this.getCustomerCard(this.orderData.customerId);
            if (this.orderData.giftCardDiscount > 0) {
              localStorage.setItem(
                'gift',
                this.orderData.giftCardDiscount.toString()
              );
            }
            if (this.orderData.couponDiscount > 0) {
              localStorage.setItem(
                'couponApplied',
                this.orderData.couponDiscount.toString()
              );
            }
            if (this.orderData.cgWallet > 0) {
              this._cgWalletRedeemAmount = this.orderData.cgWallet;
            }
          }

          if (this.orderModel && this.orderModel.genieId != Guid.EMPTY) {
            this.paymentAmount = this.orderModel.amount;
            this.totalAmount = this.orderModel.amount;
            this.getCGWalletStatus();
          }
        }
      });
  }

  get couponCodeDiscount() {
    if (localStorage.getItem('couponApplied') != null) {
      return JSON.parse(localStorage.getItem('couponApplied'));
    } else {
      return 0;
    }
  }
  get giftCardAmount() {
    if (localStorage.getItem('gift') != null) {
      return JSON.parse(localStorage.getItem('gift'));
    } else {
      return 0;
    }
  }
  get getCGWalletAmount() {
    if (localStorage.getItem('CGWallet') != null) {
      return Number(localStorage.getItem('CGWallet'));
    } else {
      return 0;
    }
  }
  get cgWalletDiscount(): number {
    if (this.orderData) {
      if (this.orderData.cgWallet && this.orderData.cgWallet > 0) {
        return this.orderData.cgWallet;
      } else {
        return 0;
      }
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
      cardName: ['', Validators.required],
      expYear: ['', Validators.required],
      expMonth: ['', Validators.required],
      cvc: [
        '',
        [Validators.required, Validators.minLength(3), Validators.maxLength(4)],
      ],
      addressZipCode:['',[Validators.pattern(/^\d{5}$/)]],
      userId: [null],
    });
  }
  getMonths(): void {
    this.months = [];
    let monthArr = moment.months();
    if (monthArr && monthArr.length > 0) {
      monthArr.forEach((x, i) => {
        let obj = {
          text: x,
          value: i + 1,
        };
        this.months.push(obj);
      });
    }
    this.cdr.detectChanges();
  }
  getyears(): void {
    let min = new Date().getFullYear();
    let max = min + 9;
    let years = [];
    for (let i = min; i <= max; i++) {
      let obj = {
        text: i,
        value: Number(i),
      };
      years.push(obj);
    }
    this.years = years;
    this.cdr.detectChanges();
  }

  getCustomerCard(customerId) {
    if (customerId) {
      this.manageOrderService
        .getCustomerCard(customerId)
        .pipe(takeUntil(this.ngUnsubscribe$))
        .subscribe((result) => {
          this.cardCollection = result?.data;
          if (this.cardCollection && this.cardCollection.length == 0) {
            this.toggleAddNewCardForm();
          }
        });
    }
  }

  closeComponent(): void {
    this.emitCloseEvent.emit(this.obj);
  }

  // CH WALLET RELATED FUNCTIONS
  getCGWalletStatus(): void {
    this.manageOrderService
      .GetReferralStats(this.orderData.customerId)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        if (res) {
          this.walletStatsModel = res?.data;
          if (this.walletStatsModel.cashWallet > 0) {
            this.cgWalletModel = true;
            this.calculateCGWallet();
          }
        }
      });
  }

  calculateCGWallet(): void {
    // if (this.walletStatsModel.cashWallet > 0 || this.orderDetail.cgWallet) {
    //   const totalItemsPrice = this.DishesPriceTotal + this.GiftPriceTotal;
    //   let totalWalletAmount = 0;
    //   if (this.walletStatsModel.cashWallet > 0) {
    //     totalWalletAmount = this.cgWalletDiscount + this.walletStatsModel.cashWallet;
    //   } else {
    //     totalWalletAmount = this.cgWalletDiscount;
    //   }
    //   const totalGiftCouponAmount = this._giftRedeemAmount + this._couponRedeemAmount;
    //   let paymentAmount = 0;
    //   let cgWalletRedeemAmount = 0;
    //   if ((totalItemsPrice - totalGiftCouponAmount) - totalWalletAmount > 0) {
    //     paymentAmount = (totalItemsPrice - totalGiftCouponAmount) - totalWalletAmount;
    //   } else {
    //     paymentAmount = 0;
    //   }
    //   cgWalletRedeemAmount = Math.abs((totalItemsPrice - totalGiftCouponAmount) - paymentAmount);
    //   this._cgWalletRedeemAmount = cgWalletRedeemAmount;
    // }

    if (this.walletStatsModel.cashWallet > 0) {
      this._cgWalletRedeemAmount = this.orderData.cgWallet
        ? this.orderData.cgWallet
        : 0;
      let totalWalletAmount =
        this.walletStatsModel.cashWallet + this.orderData.cgWallet;
      let paymentAmount = 0;
      let walletRedeemAmount = 0;
      let totalGiftCouponAmount = this.giftCardAmount + this.couponCodeDiscount;

      if (this.totalAmount - totalGiftCouponAmount - totalWalletAmount > 0) {
        paymentAmount =
          this.totalAmount - totalGiftCouponAmount - totalWalletAmount;
        // this.paymentAmount = paymentAmount;
      } else {
        paymentAmount = 0;
        // this.paymentAmount = paymentAmount;
      }

      walletRedeemAmount = Math.abs(
        this.totalAmount - totalGiftCouponAmount - paymentAmount
      );
      localStorage.setItem('CGWallet', walletRedeemAmount.toString());
      this._cgWalletRedeemAmount = walletRedeemAmount;
      if (paymentAmount === 0) {
        this.dynamicSelectedCardForm.patchValue({
          selectedCard: '',
        });
        this.showOtherPaymentOption = false;
      } else {
        this.showOtherPaymentOption = true;
      }
    } else {
      if (this.cgWalletDiscount > 0) {
        // const totalItemsPrice = this.DishesPriceTotal + this.GiftPriceTotal;
        let totalWalletAmount = 0;
        if (this.walletStatsModel.cashWallet > 0) {
          totalWalletAmount =
            this.cgWalletDiscount + this.walletStatsModel.cashWallet;
        } else {
          totalWalletAmount = this.cgWalletDiscount;
        }
        const totalGiftCouponAmount =
          this.giftCardAmount + this.couponCodeDiscount;
        let paymentAmount = 0;
        let cgWalletRedeemAmount = 0;
        if (this.totalAmount - totalGiftCouponAmount - totalWalletAmount > 0) {
          paymentAmount =
            this.totalAmount - totalGiftCouponAmount - totalWalletAmount;
        } else {
          paymentAmount = 0;
        }
        cgWalletRedeemAmount = Math.abs(
          this.totalAmount - totalGiftCouponAmount - paymentAmount
        );
        this._cgWalletRedeemAmount = cgWalletRedeemAmount;

        if (paymentAmount === 0) {
          this.dynamicSelectedCardForm.patchValue({
            selectedCard: '',
          });
          this.showOtherPaymentOption = false;
        } else {
          this.showOtherPaymentOption = true;
        }
      }
    }
  }

  // GIFT DISCOUNT RELATED FUNCTIONS
  giftCardSelect(event): void {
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
      // this.ApplyBtn = 'Process';
      this.calculateGiftValue();
    } else {
      this.dynamicGiftForm.markAllAsTouched();
      return;
    }
  }
  calculateGiftValue(): void {
    if (this.paymentAmount > 0) {
      if (this.dynamicGiftForm.controls.GiftCode.value != '') {
        this.manageOrderService
          .validateGiftCertificate(this.dynamicGiftForm.controls.GiftCode.value)
          .pipe(takeUntil(this.ngUnsubscribe$))
          .subscribe((result) => {
            if (result?.data) {
              if (result?.data?.isDeleted) {
                this.giftCartMessage = '';
                this.giftCartFailedMessage = 'has been deleted by CookinGenie';
                this.showGiftDetail = false;
                this.giftCardModal = true;
                localStorage.removeItem('gift');
                this.giftId = null;
                this.giftDataModel.giftredemptamt = 0;
                this.giftDataModel.remainingAmount = 0;
                this.giftDataModel.giftPrice = 0;
              } else if (result?.data?.remainingAmount <= 0) {
                this.giftCartMessage = '';
                this.giftCartFailedMessage =
                  'Gift card has been fully consumed.';
                this.showGiftDetail = false;
                this.giftCardModal = true;
                localStorage.removeItem('gift');
                this.giftId = null;
                this.giftDataModel.giftredemptamt = 0;
                this.giftDataModel.remainingAmount = 0;
                this.giftDataModel.giftPrice = 0;
              } else if (
                Date.parse(
                  moment(result?.data?.validFrom).format('MM/DD/YYYY')
                ) > Date.parse(moment().format('MM/DD/YYYY'))
              ) {
                this.giftCartMessage = '';
                this.giftCartFailedMessage = 'This gift card is not valid';
                this.showGiftDetail = false;
                this.giftCardModal = true;
                localStorage.removeItem('gift');
                this.giftId = null;
                this.giftDataModel.giftredemptamt = 0;
                this.giftDataModel.remainingAmount = 0;
                this.giftDataModel.giftPrice = 0;
              } else if (
                Date.parse(
                  moment(result?.data.validTill).format('MM/DD/YYYY')
                ) < Date.parse(moment().format('MM/DD/YYYY'))
              ) {
                this.giftCartMessage = '';
                this.giftCartFailedMessage =
                  'This gift card has already expired on ' +
                  moment(result?.data?.validTill).format('MM/DD/YYYY');
                this.showGiftDetail = false;
                this.giftCardModal = true;
                localStorage.removeItem('gift');
                this.giftId = null;
                this.giftDataModel.giftredemptamt = 0;
                this.giftDataModel.remainingAmount = 0;
                this.giftDataModel.giftPrice = 0;
              } else {
                this.showGiftDetail = true;
                this.giftCartMessage =
                  'The gift card has been applied successfully. Please procced to checkout.';
                this.giftCartFailedMessage = '';
                this.giftDataModel.giftPrice = result.remainingAmount;
                if (
                  this.totalAmount -
                    (localStorage.getItem('couponApplied') != null
                      ? parseFloat(localStorage.getItem('couponApplied'))
                      : 0) -
                    result?.data?.remainingAmount >
                  0
                ) {
                  this.paymentAmount =
                    this.totalAmount -
                    (localStorage.getItem('couponApplied') != null
                      ? parseFloat(localStorage.getItem('couponApplied'))
                      : 0) -
                    result?.data?.remainingAmount;
                } else {
                  this.paymentAmount = 0;
                }
                this.giftDataModel.giftredemptamt = Math.abs(
                  this.totalAmount -
                    (localStorage.getItem('couponApplied') != null
                      ? parseFloat(localStorage.getItem('couponApplied'))
                      : 0) -
                    this.paymentAmount
                );
                this.giftDataModel.remainingAmount =
                  this.giftDataModel.giftPrice -
                  this.giftDataModel.giftredemptamt;
                localStorage.setItem(
                  'gift',
                  this.giftDataModel.giftredemptamt.toString()
                );
                this.giftId = result?.data?.giftCertificateDetailId;
                if (
                  this.paymentAmount <= 0 &&
                  localStorage.getItem('couponApplied') == null
                ) {
                  this.hideCouponHtml = true;
                }
                if (this.paymentAmount === 0) {
                  this.dynamicSelectedCardForm.patchValue({
                    selectedCard: '',
                  });
                  this.showOtherPaymentOption = false;
                } else {
                  this.showOtherPaymentOption = true;
                }
                this.calculateCGWallet();
              }
            }
          });
      } else {
        this.giftCartMessage = '';
        this.showGiftDetail = false;
        localStorage.removeItem('gift');
        this.giftCardModal = false;
        this.giftId = null;
        this.giftDataModel.giftredemptamt = 0;
        this.giftDataModel.remainingAmount = 0;
        this.giftDataModel.giftPrice = 0;
      }
    }
  }

  removeGiftCard() {
    this.hideCouponHtml = false;
    this.giftCardModal = false;
    this.disableGiftValues();
    this.calculateCGWallet();
  }

  disableGiftValues(): void {
    this.showGiftDetail = false;
    this.giftCardModal = false;
    localStorage.removeItem('gift');
    this.dynamicGiftForm.patchValue({
      GiftCode: '',
    });
    this.giftId = null;
    this.giftDataModel.giftPrice = 0;
    this.giftDataModel.giftredemptamt = 0;
    this.giftDataModel.remainingAmount = 0;
    // this.ApplyBtn = 'Apply';
    this.showOtherPaymentOption = true;
    this.paymentAmount = this.totalAmount;
    this.giftCartMessage = '';
    this.giftCartFailedMessage = '';
    this.calculateCGWallet();
  }

  // COUPON DISCOUNT FUNCTIONS
  onCouponCodeSelect(event) {
    if (event.target.checked) {
      this.dynamicSelectedCardForm.patchValue({
        selectedCard: '',
      });
    } else {
      this.couponApplied = false;
      this.showOtherPaymentOption = true;
      this.dynamicCouponForm.reset();
      this.applicateRuleCouponType = 0;
      this.notApplicable = false;
      this.orderData.itemList.forEach((x) => {
        x.price = x.price + x.discountPrice;
        x.discountPrice = 0;
      });
      this.paymentAmount = this.orderModel.amount;
      this.couponCode = '';
      this.couponId = '';
      this.giftDataModel.giftredemptamt = 0;
      this.hideGiftCertificateHtml = false;
      localStorage.removeItem('couponApplied');
      this.calculateGiftValue();
      this.calculateCGWallet();
    }
  }
  checkCouponCodeExists(userInput: boolean = false) {
    if (this.dynamicCouponForm.invalid && userInput) {
      this.dynamicCouponForm.markAllAsTouched();
      return;
    }
    if (this.paymentAmount > 0) {
      this.calculateCouponDiscount(
        this.dynamicCouponForm.controls.CouponCode.value
      );
    } else {
      this.notApplicable = true;
      this.notApplicableMessage =
        "Can't apply coupon code as PAY Amount is zero.";
    }
  }
  calculateCouponDiscount(code): void {
    const param = {
      CouponCode: code,
      CustomerId: this.orderData.customerId,
    };
    this.manageOrderService
      .validateCouponCode(param)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        if (result?.data != null) {
          if (!result?.data?.isActive) {
            this.dynamicCouponForm.patchValue({
              CouponCode: code,
            });
            this.notApplicable = true;
            this.couponApplied = true;
            this.couponCodeModel = true;
            this.notApplicableMessage = 'This coupon is no longer active';
          } else if (result.isDeleted) {
            this.dynamicCouponForm.patchValue({
              CouponCode: code,
            });
            this.notApplicable = true;
            this.couponApplied = true;
            this.couponCodeModel = true;
            this.notApplicableMessage =
              'Coupon has been deleted by CookinGenie';
          } else if (
            Date.parse(moment(result?.data?.validTill).format('MM/DD/YYYY')) <
            Date.parse(moment().format('MM/DD/YYYY'))
          ) {
            this.dynamicCouponForm.patchValue({
              CouponCode: code,
            });
            this.notApplicable = true;
            this.couponApplied = true;
            this.couponCodeModel = true;
            this.notApplicableMessage =
              ' This coupon has already expired on ' +
              moment(result?.data?.validTill).format('MM/DD/YYYY');
          } else if (
            Date.parse(moment(result?.data?.validFrom).format('MM/DD/YYYY')) >
            Date.parse(moment().format('MM/DD/YYYY'))
          ) {
            this.dynamicCouponForm.patchValue({
              CouponCode: code,
            });
            this.notApplicable = true;
            this.couponCodeModel = true;
            this.couponApplied = true;
            this.notApplicableMessage = ' This coupon is not valid';
          } else if (this.totalAmount < result?.data?.minOrderValue) {
            this.dynamicCouponForm.patchValue({
              CouponCode: code,
            });
            this.notApplicable = true;
            this.couponCodeModel = true;
            this.couponApplied = true;
            this.notApplicableMessage =
              'To avail the discount, the cart value should be more than $ ' +
              result?.data?.minOrderValue;
          } else if (result?.data?.userCount >= result?.data?.maxUserCount) {
            this.dynamicCouponForm.patchValue({
              CouponCode: code,
            });
            this.notApplicable = true;
            this.couponApplied = true;
            this.couponCodeModel = true;
            this.notApplicableMessage = 'Coupon usage limit has been exceeded';
          } else if (
            result?.data?.maxUtilizeCount >= result?.data?.maxUseCount
          ) {
            this.dynamicCouponForm.patchValue({
              CouponCode: code,
            });
            this.notApplicable = true;
            this.couponApplied = true;
            this.couponCodeModel = true;
            this.notApplicableMessage = 'Coupon usage limit has been exceeded';
          } else if (result?.data != null && this.checkAppliedRule(result?.data)) {
            this.couponApplied = true;
            this.notApplicable = false;
            this.applicateRuleCouponType = result?.data?.applicationRuleType;
            this.couponDiscountValue = result?.data?.discountValue;
            this.discountType = result?.data?.discountType;
            if (
              result?.data?.applicationRuleType != ApplicationRuleType[1].id
            ) {
              this.discountApplied =
                this.discountType == this.discountTypes[0].id
                  ? result?.data?.discountValue
                  : ((this.totalAmount -
                      (localStorage.getItem('gift') != null
                        ? parseInt(localStorage.getItem('gift'))
                        : 0)) /
                      100) *
                    result?.data?.discountValue;
            }
            this.minValue = result?.data?.minOrderValue;
            this.couponId = result?.data?.id;
            this.couponCodeModel = true;
            this.couponCode = code;
            this.dynamicCouponForm.patchValue({
              CouponCode: code,
            });
            if (
              this.totalAmount -
                (localStorage.getItem('gift') != null
                  ? parseInt(localStorage.getItem('gift'))
                  : 0) -
                this.discountApplied >
              0
            ) {
              this.paymentAmount =
                this.totalAmount -
                (localStorage.getItem('gift') != null
                  ? parseInt(localStorage.getItem('gift'))
                  : 0) -
                this.discountApplied;
            } else {
              this.paymentAmount = 0;
            }
            this.couponDiscountredem = Math.abs(
              this.totalAmount -
                (localStorage.getItem('gift') != null
                  ? parseInt(localStorage.getItem('gift'))
                  : 0) -
                this.paymentAmount
            );
            localStorage.setItem(
              'couponApplied',
              this.couponDiscountredem.toString()
            );
            if (
              this.paymentAmount <= 0 &&
              localStorage.getItem('gift') == null
            ) {
              this.hideGiftCertificateHtml = true;
            }
            if (this.paymentAmount === 0) {
              this.dynamicSelectedCardForm.patchValue({
                selectedCard: '',
              });
              this.showOtherPaymentOption = false;
            } else {
              this.showOtherPaymentOption = true;
            }
            this.calculateCGWallet();
          } else {
            this.notApplicable = true;
            this.notApplicableMessage =
              'This coupon is not applicable for this order.';
          }
        } else {
          this.notApplicable = true;
          this.notApplicableMessage = 'Invalid coupon code.';
        }
      });
  }
  checkAppliedRule(apiResult: any): boolean {
    var result: boolean = false;
    if (
      apiResult.applicationRuleType == ApplicationRuleType[0].id &&
      apiResult.maxUtilizeCount <= apiResult.maxUseCount &&
      apiResult.userCount <= apiResult.maxUserCount
    ) {
      result = true;
    } else if (
      apiResult.applicationRuleType == ApplicationRuleType[2].id &&
      apiResult.maxUtilizeCount <= apiResult.maxUseCount &&
      apiResult.userCount <= apiResult.maxUserCount &&
      apiResult.genies.indexOf(this.orderModel.genieId) != -1
    ) {
      result = true;
    } else if (
      apiResult.applicationRuleType == ApplicationRuleType[1].id &&
      apiResult.maxUtilizeCount <= apiResult.maxUseCount &&
      apiResult.userCount <= apiResult.maxUserCount &&
      this.checkDishExists(
        apiResult.items,
        apiResult.discountType,
        apiResult.discountValue
      )
    ) {
      result = true;
    }
    return result;
  }

  checkDishExists(items, discountType, discountValue): boolean {
    let itemExists: boolean = false;
    this.appliedmenuItemNames = null;
    this.discountApplied = 0;
    this.orderData.itemList.forEach((x) => {
      if (items.indexOf(x.menuItemId) != -1 && x.discountPrice == 0) {
        itemExists = true;
        x.discountPrice =
          discountType == this.discountTypes[0].id
            ? discountValue
            : (x.price / 100) * discountValue;
        x.price = x.price - x.discountPrice;
        this.discountApplied += x.discountPrice;
        if (this.appliedmenuItemNames == null) {
          this.appliedmenuItemNames = '';
          this.appliedmenuItemNames = x.menuItemName;
        } else {
          this.appliedmenuItemNames =
            this.appliedmenuItemNames + ', ' + x.menuItemName;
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
    this.applicateRuleCouponType = 0;
    this.notApplicable = false;
    this.orderData.itemList.forEach((x) => {
      x.price = x.price + x.discountPrice;
      x.discountPrice = 0;
    });
    this.dynamicCouponForm.reset();
    this.paymentAmount = this.totalAmount;
    this.couponCode = '';
    this.couponId = '';
    this.giftDataModel.giftredemptamt = 0;
    localStorage.removeItem('couponApplied');
    this.calculateGiftValue();
    this.calculateCGWallet();
    this.alertService.success('Coupon has been removed successfully!');
  }

  // CARDS RELATED
  removeSpaceFromCardName(str) {
    let s = str.replace(/\s/g, '').toLowerCase();
    return `./assets/images/icons/cards/${s}.svg`;
  }
  toggleAddNewCardForm(): void {
    this.addNewCardToggle = !this.addNewCardToggle;
    this.dynamicCardForm.reset();
    this.dynamicCardForm.markAsUntouched();
    this.dynamicCardForm.updateValueAndValidity();
  }

  // Create Order Function
  createOrder(): void {
    this.payButtonDisabled = true;
    this.validateOrderValue();
  }
  validateOrderValue() {
    this.paymentAmount =
      this.totalAmount -
      ((localStorage.getItem('gift') != null
        ? Number(localStorage.getItem('gift'))
        : 0) +
        (localStorage.getItem('couponApplied') != null
          ? Number(localStorage.getItem('couponApplied'))
          : 0) +
        this._cgWalletRedeemAmount);
    if (this.paymentAmount > 0) {
      // if (this.cardCollection.length > 0 || !this.addNewCardToggle) {
      //   if (this.dynamicCardForm.invalid) {

      //   }
      // }

      if (this.cardCollection.length == 0 || this.addNewCardToggle == true) {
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
            userId: this.orderData.customerId,
          });
          this.manageOrderService
            .addCard(this.dynamicCardForm.value)
            .pipe(takeUntil(this.ngUnsubscribe$))
            .subscribe((result) => {
              if (!result?.data?.item2) {
                this.submitted = true;
                this.spinner.hide();
                Swal.fire({
                  icon: 'error',
                  title: 'Oops...',
                  text: result?.data?.item1,
                  allowOutsideClick: false,
                  allowEscapeKey: false,
                }).then((res) => {
                  this.payButtonDisabled = false;
                });
                return true;
              } else {
                this.dynamicCardForm.reset();
                this.dynamicSelectedCardForm.patchValue({
                  selectedCard: result.data.item3,
                });
                this.proceedToPayment();
              }
            });
        }
      } else if (this.cardCollection.length > 0 && !this.addNewCardToggle) {
        if (this.dynamicSelectedCardForm.invalid) {
          this.dynamicCardForm.markAllAsTouched();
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
          this.proceedToPayment();
          this.spinner.show();
        }
      } else {
        this.proceedToPayment();
        this.spinner.show();
      }
    } else {
      this.proceedToPayment();
      this.spinner.show();
    }
  }
  proceedToPayment(): void {
    let cardInfo = null;
    let couponDiscountInfo = null;
    let giftDiscountInfo = null;

    if (this.paymentAmount <= 0) {
      cardInfo = null;
    } else {
      cardInfo = {
        stripeCardId: this.dynamicSelectedCardForm.value.selectedCard.id,
        stripeCustomerId:
          this.dynamicSelectedCardForm.value.selectedCard.customerStripId,
        cardNo: this.dynamicSelectedCardForm.value.selectedCard.number,
        cardAmount: this.paymentAmount,
      };
    }

    if (this.orderData.couponDiscount && this.orderData.couponDiscount > 0) {
      couponDiscountInfo = {
        couponDiscount: this.orderData.couponDiscount,
        couponCode: this.orderData.couponCode,
        couponId: this.orderData.couponId,
      };
    } else {
      couponDiscountInfo = {
        couponDiscount:
          localStorage.getItem('couponApplied') != null
            ? Number(localStorage.getItem('couponApplied'))
            : 0,
        couponCode: this.dynamicCouponForm.controls.CouponCode.value,
        couponId: this.couponId === '' ? Guid.EMPTY : this.couponId,
      };
    }

    if (
      this.orderData.giftCardDiscount &&
      this.orderData.giftCardDiscount > 0
    ) {
      giftDiscountInfo = {
        giftCardId: this.orderData.giftId,
        giftCardDiscount: this.orderData.giftCardDiscount,
        giftCode: this.orderData.giftCode,
      };
    } else {
      giftDiscountInfo = {
        giftCardId: this.giftId === null ? Guid.EMPTY : this.giftId,
        giftCardDiscount:
          localStorage.getItem('gift') != null
            ? Number(localStorage.getItem('gift'))
            : 0,
        giftCode:
          this.giftId == null
            ? null
            : this.dynamicGiftForm.controls.GiftCode.value,
      };
    }

    let cgWalletDiscountInfo = null;
    let cgWalletDiscount = 0;
    cgWalletDiscount = this._cgWalletRedeemAmount - this.cgWalletDiscount;
    cgWalletDiscountInfo = {
      amount: cgWalletDiscount,
    };
    this.orderModel.cardInfo = cardInfo;
    this.orderModel.couponInfo = couponDiscountInfo;
    this.orderModel.giftInfo = giftDiscountInfo;
    this.orderModel.cgWalletInfo = cgWalletDiscountInfo;
    const PaymentModel = this.orderModel;

    this.manageOrderService
      .PaymentReceive(PaymentModel)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        this.payButtonDisabled = false;
        if (result?.data && result?.data?.success) {
          localStorage.removeItem('gift');
          localStorage.removeItem('couponApplied');
          localStorage.removeItem('CGWallet');
          this.payButtonDisabled = false;
          this.spinner.hide();
          this.alertService.success(result?.data?.message);
          Swal.fire({
            icon: 'success',
            title: 'Thank you for payment!',
            text: result?.data?.message,
            allowOutsideClick: false,
            allowEscapeKey: false,
          }).then((result) => {
            if (result.value) {
              this.payButtonDisabled = false;
              this.spinner.hide();
              // this.router.navigate(['/']);
              this.obj.apiCalled = true;
              this.emitCloseEvent.emit(this.obj);
              return true;
            }
          });
        } else {
          this.payButtonDisabled = false;
          this.spinner.hide();
          this.alertService.error(result?.data?.message);
        }
        // if (result) {
        //   localStorage.removeItem('gift');
        //   localStorage.removeItem('couponApplied');
        //   localStorage.removeItem('CGWallet');
        //   // this.alertService.success('You have successfully placed order(#' + result.item3 + ') for customer ' + this.customerData.customerName + '.');
        //   sessionStorage.setItem('generateOrder', moment().format('MM/DD/YYYY h:mm:ss a'));
        //   // this.router.navigate(['/orders']);
        //   this.payButtonDisabled = false;
        // } else {
        //   //
        //   Swal.fire({
        //     icon: 'error',
        //     title: 'Oops...',
        //     text: result.item2,
        //     allowOutsideClick: false,
        //     allowEscapeKey: false,
        //   }).then((result) => {
        //     if (result.value) {
        //       this.payButtonDisabled = false;
        //       return true;
        //     }
        //   });
        //   return true;
        // }
      });
  }

  // ON DESTROY EVENT
  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
    localStorage.removeItem('gift');
    localStorage.removeItem('couponApplied');
    localStorage.removeItem('CGWallet');
    document.body.classList.remove('overflow-hidden');
  }
}
