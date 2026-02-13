import {
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  OnDestroy,
  OnChanges,
  SimpleChanges,
  HostListener,
  TemplateRef,
} from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { takeUntil, Subject } from 'rxjs';
import Swal from 'sweetalert2';
import { ActivatedRoute, Router } from '@angular/router';
import { Guid } from 'guid-typescript';
import * as moment from 'moment';
import {
  ManageOrderService,
  DiscountTypes,
  ApplicationRuleType,
  FadeInAnimation,
  SlideUpAnimation,
  IOrders,
  WindowRef,
} from '@cookingenie/utility';
import { BsModalRef, BsModalService, ModalOptions } from 'ngx-bootstrap/modal';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-edit-order',
  templateUrl: './edit-order.component.html',
  styleUrls: ['./edit-order.component.scss'],
  animations: [SlideUpAnimation, FadeInAnimation],
})
export class EditOrderComponent implements OnInit, OnChanges, OnDestroy {
  minimumOrderValue = 0;
  @Output() emitCloseEvent = new EventEmitter();
  @Input() InputOrderData = {} as IOrders;
  OrderId: any;
  OrderNumber: any;
  totalDishPrice = 0;
  totalComboPrice = 0;
  totalMealPrepPrice = 0;
  private obj = { apiCalled: false, isClose: true };
  public orderDetail = null;
  public isMoreDishes = false;
  public payLater = false;
  public isMobileView = false;
  dishdetail = false;
  public hasPaymentOnCard = false;
  public hasInstructionVisibleIndex = -1;
  public discountTypes = DiscountTypes;
  public isSubmitButtonDisabled = false;
  public _couponRedeemAmount = 0;
  public _giftRedeemAmount = 0;
  public cardAppliedInfo = null;
  public existingCardList = [];
  public addNewCardFormSubmit = false;
  public isNewCardSubmit = false;
  public cardNumberExist = false;
  public newPrice = 0;
  public detectScroll = false;
  public hasGiftCardInvalid = false;
  public hasCouponInvalid = false;
  public _payLaterAmount = 0;
  public UserId: any;
  updatedisable: boolean = true;
  public bsModalRef?: BsModalRef;
  public hasEditTip = false;
  public hasDeleteTip = true;
  public tipCollection = [];
  public selectedTipValue = 0;
  public checkedTipValue = 0;
  public alreadySelectedTipValue = 0;
  public tipValue = 0;
  public alreadySelectedTipPrice = 0;
  public otherTipValue = null;
  public tipOtherValueUpdate = new Subject<any>();
  public hasEditDietary = false;
  public dietaryInstruction = null;
  public isDietaryUpdated = false;
  public isDietaryAccepted = false;
  public otherDietaryValue = new Subject<string>();
  public checkDieatryInstructionMandate = true;
  public serviceStyle: number;
  public serviceStyleTotal = 0;
  public serviceStylePortion = 0;
  public serviceStylelist = [];
  public selectedServiceStyle: any;
  public serviceType: any;
  public id: any;
  public maximumPortion: any;
  public serviceStylePrice = 0;
  public isServicePortionNotAdded = false;
  public isPortionNotInRange = false;
  public orderDate = '';
  public orderStatus = 0;
  public isCardExpired = true;
  public tipAdded = false;
  // CG WALLET
  // public cgWalletModel = false;
  public walletStatsModel = {
    cashWallet: 0,
    pending: 0,
    success: 0,
  };
  public _cgWalletRedeemAmount = 0;
  private ngUnsubscribe$ = new Subject();
  cardList: any = [];
  public collapesSection = -1;
  bodyheight: boolean = true;
  hideGenieInfo: boolean = false;
  public cloneComboItems = [];
  public editModeServiceStyle = false;
  public isDietary = true;
  public dietaryCollection = [];
  public slicedCharText: number = 110;
  public sliceCount: number = 110;
  dietaryCollectionData: any[];
  public submitted = false;
  public portionList = [];

  constructor(
    private activatedRoute: ActivatedRoute,
    private alertService: ToastrService,
    private router: Router,
    private manageOrderService: ManageOrderService,
    private bsModalService: BsModalService,
    private spinner: NgxSpinnerService
  ) {
    this.tipOtherValueUpdate
      .pipe(debounceTime(500), distinctUntilChanged())
      .subscribe((value) => {
        this.onChangeOtherTipValue(value);
      });
    this.otherDietaryValue
      .pipe(debounceTime(1000), distinctUntilChanged())
      .subscribe((value) => {
        // let item = this.dietaryCollection[this.dietaryCollection.length - 1];
        let item = this.dietaryCollection.find((x) => x.name == 'other');
        item.value = value;
        this.isDietaryUpdated = true;
        if (value == null) {
          item.otherDescription = null;
        }
      });
  }

  ngOnInit(): void {
    this.serviceStyle = 0;
    this.isMobileView = false;
    if (this.isMobileView) {
      if (document.getElementById('mainWrapper').classList.contains('greyMobBg')) {
        document.getElementById('mainWrapper').classList.add('bgWhite');
      }
    }
    this.OrderId = this.InputOrderData.orderInfo.orderId;
    this.OrderNumber = this.InputOrderData.orderInfo.orderNo;
    this.UserId = this.InputOrderData.orderCustomerInfo.customerId;


    this.isDietaryAccepted = this.InputOrderData.orderInfo.isDietaryAccepted;
    this.getOrderDetail();
    setTimeout(() => {
      this.getcardList();
      this.getTipConfiguration();
    }, 1200);
    // this.dietaryCollection = this.InputOrderData.dietaryRestrictionCollection;
    // this.dietaryCollection?.filter((it) => it['isSelected']);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes) {
    }
  }

  getcardList(): void {
    this.manageOrderService.getCards(this.UserId).subscribe((result: any) => {
      if (result) {
        this.cardList = result?.data;
        var cardNumberCheck = this.cardList.find(
          (x: any) => x.number == this.orderDetail?.cardNumber
        );
        if (cardNumberCheck || this.orderDetail?.cardNumber == null) {
          this.cardNumberExist = true;
        }
      } else {
        this.cardList = [];
      }
    });
  }

  get additionalCartVal():number{
    const additionalAmt =(this.DishesPriceTotal + this.MealPrepPriceTotal + this.ComboDishesPriceTotal + this.serviceStyleTotal+this.GiftPriceTotal)- this.orderDetail?.actualAmount ;    
    return additionalAmt;
  }

  toggleCollapesible(index: number): void {
    this.collapesSection = this.collapesSection != index ? index : -1;
  }

  get getCuisineNames() {
    if (this.orderDetail) {
      if (this.orderDetail.itemList && this.orderDetail.itemList.length > 0) {
        const cusBask = this.orderDetail.itemList.reduce((mArray, val) => {
          const duplCate = mArray.indexOf(val.cusineName);
          if (duplCate === -1) {
            mArray.push(val.cusineName);
          }
          return mArray;
        }, []);
        return cusBask;
      } else {
        return [];
      }
    }
  }
  get DishesPriceTotal(): number {
    if (this.orderDetail) {
      if (this.orderDetail.itemList && this.orderDetail.itemList.length > 0) {
        this.totalDishPrice = Number(
          this.orderDetail.itemList.reduce(
            (total, item) =>
              (item.discount > 0 ? item.price + item.discount : item.price) +
              total,
            0
          )
        );
        return this.totalDishPrice;
      } else {
        return 0;
      }
    }
  }
  get ComboDishesPriceTotal(): number {
    if (this.orderDetail) {
      if (
        this.orderDetail.comboItemList &&
        this.orderDetail.comboItemList.length > 0
      ) {
        this.totalComboPrice = Number(
          this.orderDetail.comboItemList.reduce(
            (total, item) => item.price + total,
            0
          )
        );
        return this.totalComboPrice;
      } else {
        return 0;
      }
    }
  }
  get GiftPriceTotal(): number {
    if (this.orderDetail) {
      if (
        this.orderDetail.giftItemList &&
        this.orderDetail.giftItemList.length > 0
      ) {
        return Number(
          this.orderDetail.giftItemList.reduce(
            (total, item) => item.price + total,
            0
          )
        );
      } else {
        return 0;
      }
    }
  }
  get ComboPriceTotal(): number {
    if (this.orderDetail) {
      if (
        this.orderDetail.comboItemList &&
        this.orderDetail.comboItemList.length > 0
      ) {
        return Number(
          this.orderDetail.comboItemList.reduce(
            (total, item) => item.price + total,
            0
          )
        );
      } else {
        return 0;
      }
    }
  }
  get couponDiscount(): number {
    if (this.orderDetail) {
      if (
        this.orderDetail.couponDiscount &&
        this.orderDetail.couponDiscount > 0
      ) {
        return this.orderDetail.couponDiscount;
      } else {
        return 0;
      }
    }
  }
  get MealPrepPriceTotal(): number {
    if (this.orderDetail) {
      if (
        this.orderDetail.mealPrepItemList &&
        this.orderDetail.mealPrepItemList.length > 0
      ) {
        this.totalMealPrepPrice = Number(
          this.orderDetail.mealPrepItemList.reduce(
            (total, item) =>
              (item.discount > 0 ? item.price + item.discount : item.price) +
              total,
            0
          )
        );
        return this.totalMealPrepPrice;
      } else {
        return 0;
      }
    }
  }
  onChangeTipValue(event: any): void {
    let val = event.target.value;
    if (event.target.checked) {
      this.checkedTipValue = val;
      this.selectedTipValue = val;
      this.tipValue =
        this.alreadySelectedTipValue != this.selectedTipValue
          ? this.selectedTipValue
          : this.alreadySelectedTipValue;
    } else {
      this.checkedTipValue = 0;
      this.selectedTipValue = 0;
      this.tipValue =
        this.alreadySelectedTipValue > 0 ? this.alreadySelectedTipValue : 0;
    }
    this.otherTipValue = null;
  }
  onChangeOtherTipValue(value: any) {
    const val = this.checkInputValue(Number(value));
    if (val > 0) {
      this.otherTipValue = val;
      this.selectedTipValue = val;
      this.tipValue =
        this.alreadySelectedTipValue != this.selectedTipValue
          ? this.selectedTipValue
          : this.alreadySelectedTipValue;
    } else {
      this.otherTipValue = null;
      this.selectedTipValue = 0;
      this.tipValue =
        this.alreadySelectedTipValue > 0 ? this.alreadySelectedTipValue : 0;
    }
    this.checkedTipValue = 0;
  }
  editTip(): void {
    this.hasEditTip = !this.hasEditTip;
    var other = this.tipCollection.find((x: any) => x.price == this.tipValue);
    if (!other && !this.otherTipValue) {
      this.otherTipValue = this.tipValue;
    }
  }
  openConfirmationModal(template: TemplateRef<any>): void {
    const initialState: ModalOptions = {
      animated: true,
      backdrop: true,
      ignoreBackdropClick: true,
      keyboard: false,
      class: 'editTipModal modal-dialog-centered',
    };
    this.bsModalRef = this.bsModalService.show(template, initialState);
  }
  get giftCardDiscount(): number {
    if (this.orderDetail) {
      if (
        this.orderDetail.giftCardDiscount &&
        this.orderDetail.giftCardDiscount > 0
      ) {
        return this.orderDetail.giftCardDiscount;
      } else {
        return 0;
      }
    }
  }
  get totalBillAmount(): number {
    return (
      this.DishesPriceTotal +
      this.GiftPriceTotal +
      this.ComboPriceTotal +
      this.MealPrepPriceTotal +
      this.orderDetail?.serviceFee +
      this.modifiedServiceFee+
      this.serviceStyleTotal -
      ((this.orderDetail && this.orderDetail.cardPayment != null
        ? this.orderDetail.cardPayment
        : 0) +
      (this._giftRedeemAmount +
        this._couponRedeemAmount +
        this.cgWalletDiscount))
    );
  }
  get cgWalletDiscount(): number {
    if (this.orderDetail) {
      if (this.orderDetail.cgWallet && this.orderDetail.cgWallet > 0) {
        return this.orderDetail.cgWallet;
      } else {
        return 0;
      }
    }
  }
  get tipValuePrice(): number {
    if (this.tipValue > 0) {
      return Number(
        (
          ((this.DishesPriceTotal +
            this.ComboPriceTotal +
            this.MealPrepPriceTotal +
            this.serviceStyleTotal) *
            this.tipValue) /
          100
        ).toFixed(2)
      );
    } else {
      return 0;
    }
  }
  getOrderDetail(): void {
    this.manageOrderService
      .GetOrderDetail(this.OrderId)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        if (res) {
          setTimeout(() => {
            this.orderDetail = res?.data;
            this.orderDate = this.orderDetail.scheduleDate;
            this.orderStatus = this.orderDetail.orderStatusId;
            if (this.orderDetail.tipForGenie != null) {
              this.tipAdded = true;
            }
            this.dietaryCollection = res?.data.dietaryRestrictionCollection;
            this.dietaryCollection?.filter((it) => it['isSelected']);

            this.selectedServiceStyle = this.orderDetail.serviceStyle.find(
              (x) => x.isSelected == true
            );
            this.serviceStyleTotal = this.selectedServiceStyle
              ? this.selectedServiceStyle?.totalPrice
              : 0;
            this.serviceStylePortion = this.selectedServiceStyle?.portion;
            this.id = this.selectedServiceStyle?.id;
            this.GetMinimumOrderValue(this.orderDetail.chefId);
            if (
              this.orderDetail &&
              this.orderDetail.payLaterId &&
              this.orderDetail.payLaterAmount > 0
            ) {
              this.payLater = true;
            }
            if (
              this.orderDetail.couponDiscount &&
              this.orderDetail.couponDiscount > 0
            ) {
              this._couponRedeemAmount = this.orderDetail.couponDiscount;
            }
            if (
              this.orderDetail.giftCardDiscount &&
              this.orderDetail.giftCardDiscount > 0
            ) {
              this._giftRedeemAmount = this.orderDetail.giftCardDiscount;
            }
            if (
              this.orderDetail.payLaterAmount &&
              this.orderDetail.payLaterAmount > 0
            ) {
              this._payLaterAmount = this.orderDetail.payLaterAmount;
            }
            this.checkedTipValue = this.orderDetail.tipForGenie?.percentage;
            this.alreadySelectedTipValue =
              this.orderDetail.tipForGenie?.percentage;
            this.alreadySelectedTipPrice = this.orderDetail.tipForGenie?.price;
            this.tipValue =
              this.alreadySelectedTipValue > 0
                ? this.alreadySelectedTipValue
                : 0;
            if (!(this.checkedTipValue > 0)) {
              this.hasEditTip = true;
              this.hasDeleteTip = false;
            }
            this.dietaryInstruction = this.orderDetail.dietaryInstruction;
            if (this.orderDetail.dietaryRestrictionCollection != null) {
              this.dietaryCollection =
                this.orderDetail.dietaryRestrictionCollection;
            }

            this.hasEditDietary =
              this.editDietaryRestriction == null ? true : false;
            setTimeout(() => {
              this.getCGWalletStatus();
            }, 500);
          }, 600);
        }
      });
  }

  closeComponent(): void {
    this.emitCloseEvent.emit(this.obj);
  }
  onAddMoreDishes(): void {
    this.isMoreDishes = !this.isMoreDishes;
    this.bodyheight = false;
    if (this.isMobileView && this.isMoreDishes) {
      document.body.classList.add('overflow-hidden');
    }
    //this.calculateServiceStylePrice(this.selectedServiceStyle);
  }
  backtomenu() {
    this.isMoreDishes = false;
    this.hideGenieInfo = false;
  }
  handleDateTimeChange(event): void {
    if (event.isClosed) {
      this.orderDetail.scheduleDate = moment(event.model.date).format(
        'YYYY-MM-DD'
      );
      this.orderDetail.fromTime = event.model.fromTime;
      this.orderDetail.toTime = event.model.toTime;
      this.orderDetail.avaliablityId = event.model.id;
    }
  }
  handleAddressChange(event): void {
    if (event.isClosed) {
    }
  }

  handleReturnToEditOrder(event): void {
    this.bodyheight = true;
    this.isMoreDishes = false;
    if (!this.isMoreDishes) {
      if (this.isMobileView) {
        document.body.classList.remove('overflow-hidden');
        window.scrollTo(0, 0);
      }
      if (
        this.orderDetail.couponDiscount &&
        this.orderDetail.couponDiscount > 0
      ) {
        this.checkCouponCodeValid();
      } else if (this.orderDetail.giftCode != null) {
        this.checkGiftCodeValid();
      }
      // if (!this.orderDetail.couponDiscount && !this.orderDetail.giftCode) {
      //   this.calculateCGWallet();
      // }
    }
    this.calculateServiceStylePrice(this.selectedServiceStyle, event);
  }

  toggleInstruction(index): void {
    this.hasInstructionVisibleIndex =
      this.hasInstructionVisibleIndex == index ? -1 : index;
  }

  removeComboItem(index: number): void {
    if (
      !(
        this.orderDetail.comboItemList.length == 1 &&
        this.orderDetail.itemList.length == 0 &&
        this.orderDetail.mealPrepItemList.length == 0
      )
    ) {
      Swal.fire({
        title: 'Delete Combo',
        text: 'Are you sure you want to remove this combo?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#444F34',
        cancelButtonColor: '#AB4D21',
        confirmButtonText: 'Yes, delete it!',
        allowOutsideClick: false,
        allowEscapeKey: false,
        reverseButtons: true,
      }).then((result) => {
        if (result.value) {
          if (this.orderDetail.comboItemList.length > 0) {
            this.orderDetail.comboItemList.splice(index, 1);
            this.calculateServiceStylePrice(this.selectedServiceStyle, true);
            this.serviceStylePrice = 0;
            this.serviceStyleTotal = 0;
            if (
              this.orderDetail.couponDiscount &&
              this.orderDetail.couponDiscount > 0
            ) {
              this.checkCouponCodeValid();
            } else if (this.orderDetail.giftCode != null) {
              this.checkGiftCodeValid();
            }
          }
        }
      });
    } else {
      Swal.fire({
        title: 'Oops..',
        text: "You won't be able to delete this. Atleast one dish, combo or mealprep should be in the cart to edit this order.",
        icon: 'warning',
        confirmButtonColor: '#444F34',
        allowOutsideClick: false,
        allowEscapeKey: false,
      }).then((result) => {
        return;
      });
    }
  }
  removeDishItem(index: number): void {
    if (
      !(
        this.orderDetail.itemList.length == 1 &&
        this.orderDetail.comboItemList.length == 0 &&
        this.orderDetail.mealPrepItemList.length == 0
      )
    ) {
      Swal.fire({
        title: 'Delete Dish',
        text: 'Are you sure you want to remove this dish?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#444F34',
        cancelButtonColor: '#AB4D21',
        confirmButtonText: 'Yes, delete it!',
        allowOutsideClick: false,
        allowEscapeKey: false,
        reverseButtons: true,
      }).then((result) => {
        if (result.value) {
          if (this.orderDetail.itemList.length > 0) {
            this.orderDetail.itemList.splice(index, 1);
            /* this.calculateServiceStylePrice();*/
            if (
              this.orderDetail.couponDiscount &&
              this.orderDetail.couponDiscount > 0
            ) {
              this.checkCouponCodeValid();
            } else if (this.orderDetail.giftCode != null) {
              this.checkGiftCodeValid();
            }
            this.calculateServiceStylePrice(this.selectedServiceStyle, true);
            this.serviceStylePrice = 0;
            this.serviceStyleTotal = 0;
          }
        }
      });
    } else {
      Swal.fire({
        title: 'Oops..',
        text: "You won't be able to delete this. Atleast one dish, combo or mealprep should be in the cart to edit this order.",
        icon: 'warning',
        confirmButtonColor: '#444F34',
        allowOutsideClick: false,
        allowEscapeKey: false,
      }).then((result) => {
        return;
      });
    }
  }
  removeMealPrepItem(index: number): void {
    if (
      !(
        this.orderDetail.itemList.length == 0 &&
        this.orderDetail.comboItemList.length == 0 &&
        this.orderDetail.mealPrepItemList.length == 1
      )
    ) {
      Swal.fire({
        title: 'Delete MealPrep',
        text: 'Are you sure you want to remove this mealprep?',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#444F34',
        cancelButtonColor: '#AB4D21',
        confirmButtonText: 'Yes, delete it!',
        allowOutsideClick: false,
        allowEscapeKey: false,
        reverseButtons: true,
      }).then((result) => {
        if (result.value) {
          if (this.orderDetail.mealPrepItemList.length > 0) {
            this.orderDetail.mealPrepItemList.splice(index, 1);
            if (
              this.orderDetail.couponDiscount &&
              this.orderDetail.couponDiscount > 0
            ) {
              this.checkCouponCodeValid();
            } else if (this.orderDetail.giftCode != null) {
              this.checkGiftCodeValid();
            }
            // if (
            //   !this.orderDetail.couponDiscount &&
            //   !this.orderDetail.giftCode
            // ) {
            //   this.calculateCGWallet();
            // }
            this.calculateServiceStylePrice(this.selectedServiceStyle, true);
          }
        }
      });
    } else {
      Swal.fire({
        title: 'Oops..',
        text: "You won't be able to delete this. Atleast one dish, combo or mealprep should be in the cart to edit this order.",
        icon: 'warning',
        confirmButtonColor: '#444F34',
        allowOutsideClick: false,
        allowEscapeKey: false,
      }).then((result) => {
        return;
      });
    }
  }
  GetMinimumOrderValue(genieId) {
    this.manageOrderService
      .GetMinimumOrderValue(genieId)
      .subscribe((result) => {
        this.minimumOrderValue = result?.data;
      });
  }
  // UPDATE DISH PORTION PRICE
  handleChangePrice(cartItemId: any, portionSize: any, item?: any): void {
    this.updatedisable = false;
    //if (item.portion != portionSize) {
    this.manageOrderService
      .GetPortionPrice(cartItemId, portionSize, item.itemId)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        if (res) {
          item.portion = portionSize;
          item.price = res?.data;
          if (item.discount > 0) {
            this.newPrice = res?.data;
          }
          /*this.calculateServiceStylePrice();*/
          this.alertService.success('Price updated successfully!');
          if (
            this.orderDetail.couponDiscount &&
            this.orderDetail.couponDiscount > 0
          ) {
            this.checkCouponCodeValid();
          } else if (this.orderDetail.giftCode != null) {
            this.checkGiftCodeValid();
          }
          // if (!this.orderDetail.couponDiscount && !this.orderDetail.giftCode) {
          //   this.calculateCGWallet();
          // }
          this.calculateServiceStylePrice(this.selectedServiceStyle, true);
          if (this.isMobileView) {
            let sh = document.body.scrollHeight;
            const fElem = document
              .getElementById('footerElement')
              .getBoundingClientRect();
            setTimeout(() => {
              if (sh < document.body.scrollHeight) {
                window.scrollTo(0, fElem.top - 10);
              }
            }, 300);
          }
        }
        this.updatedisable = true;
      });

    //}
  }

  // UPDATE COMBO PORTION PRICE
  handleComboChangePrice(
    orderItemId: any,
    portionSize: any,
    comboId: any
  ): void {
    this.updatedisable = false;
    if (orderItemId != Guid.EMPTY) {
      this.manageOrderService
        .GetComboPortionPrice(orderItemId, portionSize)
        .pipe(takeUntil(this.ngUnsubscribe$))
        .subscribe((res) => {
          if (res?.data) {
            const comboData = this.orderDetail.comboItemList.find(
              (x: any) => x.id == orderItemId
            );
            const additionalCost = res.data.comboItemPortionSizePrice.find(x => x.comboItemPrice >= 0)
            comboData.price = res?.data?.totalComboPrice + (additionalCost ? additionalCost.comboItemPrice : 0);
            comboData.collection.forEach((comboItem) => {
              // var resComboItem = res.comboItemPortionSizePrice.find((x: any) => x.comboItemId == comboItem.dishId);
              // comboItem.price = resComboItem.comboItemPrice;
              // comboItem.portionSize = resComboItem.comboItemPortionSize;
              if (comboItem.isExtraDish) {
                var updatePrice = res?.data?.comboItemPortionSizePrice.find(
                  (x: any) =>
                    x.comboCategoryId == comboItem.comboCategoryId &&
                    comboItem.dishId == x.dishId
                );
                comboItem.portionSize = updatePrice.comboItemPortionSize;
                comboItem.price = updatePrice.comboItemPrice;
                // comboData.price += updatePrice.comboItemPrice;
              }
            });
            comboData.categoryCollection.forEach((category) => {
              category.collection.forEach((comboItem) => {
                // var resComboItem = res.comboItemPortionSizePrice.find((x: any) => x.comboItemId == comboItem.dishId);
                // comboItem.price = resComboItem.comboItemPrice;
                // comboItem.portionSize = resComboItem.comboItemPortionSize;
                if (comboItem.isExtraDish) {
                  var updatePrice = res?.data?.comboItemPortionSizePrice.find(
                    (x: any) =>
                      x.comboCategoryId == comboItem.comboCategoryId &&
                      comboItem.dishId == x.dishId
                  );
                  comboItem.portionSize = updatePrice.comboItemPortionSize;
                  comboItem.price = updatePrice.comboItemPrice;
                  comboData.price += updatePrice.comboItemPrice;
                }
              });
            });
            /*this.calculateServiceStylePrice();*/
            this.alertService.success('Price updated successfully!');
            if (
              this.orderDetail.couponDiscount &&
              this.orderDetail.couponDiscount > 0
            ) {
              this.checkCouponCodeValid();
            } else if (this.orderDetail.giftCode != null) {
              this.checkGiftCodeValid();
            }
            // if (
            //   !this.orderDetail.couponDiscount &&
            //   !this.orderDetail.giftCode
            // ) {
            //   this.calculateCGWallet();
            // }
            this.calculateServiceStylePrice(this.selectedServiceStyle, true);
            if (this.isMobileView) {
              let sh = document.body.scrollHeight;
              const fElem = document
                .getElementById('footerElement')
                .getBoundingClientRect();
              setTimeout(() => {
                if (sh < document.body.scrollHeight) {
                  window.scrollTo(0, fElem.top - 10);
                }
              }, 300);
            }
          }
          this.updatedisable = true;
        });
    } else {
      var comboData = this.orderDetail.comboItemList.find(
        (x: any) => x.comboId == comboId
      );
      var totalPrice = 0;
      var perPersonPrice = 0;
      comboData.collection.forEach((comboItem) => {
        /*perPersonPrice = comboItem.price / comboItem.portionSize;*/
        comboItem.price =
          (comboItem.price / comboItem.portionSize) * portionSize;
        comboItem.portionSize = portionSize;
      });
      comboData.categoryCollection.forEach((category) => {
        category.collection.forEach((comboItem) => {
          perPersonPrice = comboItem.price / comboItem.portionSize;
          comboItem.price = perPersonPrice * portionSize;
          comboItem.portionSize = portionSize;
          if (comboItem.isExtraDish) {
            totalPrice += comboItem.price;
          }
        });
      });
      if (comboData.comboType == 2) {
        var portionPrice = comboData.portionPriceJson.find(
          (x) => x.portion == portionSize
        );
        totalPrice += portionPrice.price;
      } else {
        totalPrice += comboData.perPortionPrice * portionSize; //+ (perPersonPrice * portionSize);
      }
      comboData.price = totalPrice;

      // var comboData = this.orderDetail.comboItemList.find((x: any) => x.comboId == comboId);
      // var totalPrice = 0;
      // var perPersonPrice = 0;
      // comboData.collection.forEach((comboItem => {
      //   perPersonPrice = comboItem.price / comboItem.portionSize;
      //   comboItem.price = perPersonPrice * portionSize;
      //   comboItem.portionSize = portionSize;
      // }));
      // comboData.categoryCollection.forEach((category => {
      //   category.collection.forEach((comboItem) => {
      //     perPersonPrice = comboItem.price / comboItem.portionSize;
      //     comboItem.price = perPersonPrice * portionSize;
      //     comboItem.portionSize = portionSize;
      //     if (comboItem.isExtraDish) {
      //       totalPrice += comboItem.price;
      //     }
      //   })
      // }));
      // totalPrice += perPersonPrice * portionSize;
      // comboData.price = totalPrice;
      this.alertService.success('Price updated successfully!');
      if (
        this.orderDetail.couponDiscount &&
        this.orderDetail.couponDiscount > 0
      ) {
        this.checkCouponCodeValid();
      } else if (this.orderDetail.giftCode != null) {
        this.checkGiftCodeValid();
      }
      // if (!this.orderDetail.couponDiscount && !this.orderDetail.giftCode) {
      //   this.calculateCGWallet();
      // }
      this.calculateServiceStylePrice(this.selectedServiceStyle, true);
      if (this.isMobileView) {
        let sh = document.body.scrollHeight;
        const fElem = document
          .getElementById('footerElement')
          .getBoundingClientRect();
        setTimeout(() => {
          if (sh < document.body.scrollHeight) {
            window.scrollTo(0, fElem.top - 10);
          }
        }, 300);
      }
      this.updatedisable = true;
    }
  }

  // UPDATE Meal Prep PORTION PRICE
  handleMealPrepChangePrice(
    cartItemId: any,
    portionSize: any,
    item?: any
  ): void {
    this.updatedisable = false;
    var updatedPrice = item.mealPrepPortionPriceJson.find(
      (x) => x.portion == portionSize
    );
    if (updatedPrice) {
      item.portion = portionSize;
      item.price = updatedPrice?.price;
      if (item.discount > 0) {
        this.newPrice = updatedPrice?.price;
      }
      this.alertService.success('Price updated successfully!');
      if (
        this.orderDetail.couponDiscount &&
        this.orderDetail.couponDiscount > 0
      ) {
        this.checkCouponCodeValid();
      } else if (this.orderDetail.giftCode != null) {
        this.checkGiftCodeValid();
      }
      // if (!this.orderDetail.couponDiscount && !this.orderDetail.giftCode) {
      //   this.calculateCGWallet();
      // }
      this.calculateServiceStylePrice(this.selectedServiceStyle, true);
      if (this.isMobileView) {
        let sh = document.body.scrollHeight;
        const fElem = document
          .getElementById('footerElement')
          .getBoundingClientRect();
        setTimeout(() => {
          if (sh < document.body.scrollHeight) {
            window.scrollTo(0, fElem.top - 10);
          }
        }, 300);
      }
    }
    this.updatedisable = true;
  }

  // HANDLE CARD CHANGE EVENT
  handleCardChange(event): void {
    this.addNewCardFormSubmit = false;
    if (event.cardItem) {
      this.cardAppliedInfo = {
        StripeCardId: event.cardItem.id,
        StripeCustomerId: event.cardItem.customerStripId,
        CardNo: event.cardItem.number,
      };
    }
    if (event.list && event.list.length > 0) {
      this.existingCardList = event.list;
    }
    if (event.isAddNewCard) {
      this.addNewCardFormSubmit = true;
    }
  }

  handleButtonDisableStatus(event): void {
    if (event) {
      this.isSubmitButtonDisabled = false;
      this.isNewCardSubmit = false;
    }
  }

  handleProceedToPay(event): void {
    if (event) {
      this.updateOrder();
    }
  }

  handleReturnToOrderFromPayment(event) {
    if (event) {
      this.hasPaymentOnCard = false;
      this.orderDetail.cardNumber = null;
      this.cardAppliedInfo = null;
    }
  }

  getDietaryInstriction() {
    this.manageOrderService
      .getDietaryInstriction(this.InputOrderData.orderCustomerInfo.customerId)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        if (res) {
          this.dietaryCollection = res?.data?.userDietaryDto;
          this.isDietaryUpdated = true;
        }
      });
  }

  onDietaryChange(event: any, item: any): void {
    this.isDietaryUpdated = true;
    if (item.name != 'other') {
      this.dietaryCollectionData = this.dietaryCollection;
    }
    if (item.name == 'other' && !item.isSelected) {
      this.onOtherValueChange(null);
    }
  }

  onOtherValueChange(value): void {
    this.otherDietaryValue.next(value);
  }

  // UPDATE ORDER
  updateOrder(): void {
    this.submitted = true;
    this.isSubmitButtonDisabled = true;
    if (this.isServicePortionNotAdded || this.isPortionNotInRange) {
      this.isSubmitButtonDisabled = false;
      return;
    }
    if (this.serviceStylePortion < 2 || this.serviceStylePortion > 50) {
      if (this.serviceStylePortion.toString() == '') {
        this.isServicePortionNotAdded = true;
      } else {
        this.isPortionNotInRange = true;
      }

      this.editModeServiceStyle = false;
      this.isSubmitButtonDisabled = false;
      return;
    }
    if (
      this.editModeServiceStyle &&
      this.serviceStylePortion >= 2 &&
      this.serviceStylePortion <= 50
    ) {
      this.serviceStyleTotal =
        Number(this.selectedServiceStyle?.perPortionPrice) *
        this.serviceStylePortion;
    }
    if (
      this.totalDishPrice + this.totalComboPrice + this.totalMealPrepPrice <
      this.minimumOrderValue
    ) {
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text:
          'Minimum order value should be equal or greater than $' +
          this.minimumOrderValue +
          '.00',
        allowOutsideClick: false,
        allowEscapeKey: false,
      }).then((result) => {
        this.isSubmitButtonDisabled = false;
        return;
      });
      this.isSubmitButtonDisabled = false;
      return;
    } else {
      this.isSubmitButtonDisabled = true;
      let giftDiscountInfo = null;
      let couponDiscountInfo = null;
      let cardAppliedInfo = null;
      let cgWalletAmountPayload = null;
      let payLaterInfo = null;
      let orderTipInfo = null;

      if (this.orderDetail.giftCode && this._giftRedeemAmount > 0) {
        giftDiscountInfo = {
          GiftCardId: this.orderDetail.giftId,
          GiftCardDiscount: this._giftRedeemAmount,
          GiftCode: this.orderDetail.giftCode,
        };
      } else {
        giftDiscountInfo = null;
      }
      if (this._couponRedeemAmount && this._couponRedeemAmount > 0) {
        couponDiscountInfo = {
          CouponDiscount: this._couponRedeemAmount,
          CouponCode: this.orderDetail.couponCode,
          CouponId: this.orderDetail.couponId,
        };
      } else {
        couponDiscountInfo = null;
      }
      // let cgWalletDiscount = 0;
      // cgWalletDiscount = this._cgWalletRedeemAmount - this.cgWalletDiscount;
      // if (cgWalletDiscount > 0 || cgWalletDiscount < 0) {
      //   cgWalletAmountPayload = {
      //     Amount: cgWalletDiscount,
      //   };
      // } else {
      //   cgWalletAmountPayload = null;
      // }

      if (this.orderDetail.cardNumber && !this.orderDetail.isCardNotFound && !this.orderDetail.isCardExpired) {
        cardAppliedInfo = {
          CardAmount:
            Number((this.DishesPriceTotal +
            this.GiftPriceTotal +
            this.ComboPriceTotal +
            this.MealPrepPriceTotal +
            this.orderDetail?.serviceFee+
            this.modifiedServiceFee+
            this.serviceStyleTotal -
            this.orderDetail.cardPayment -
            (this._giftRedeemAmount +
              this._couponRedeemAmount +
              this.cgWalletDiscount)).toFixed(2)),
          CardNo: this.orderDetail.cardNumber
        };
      } else if (this.cardAppliedInfo != null) {
        this.cardAppliedInfo.CardAmount =
          Number((this.DishesPriceTotal +
          this.GiftPriceTotal +
          this.ComboPriceTotal +
          this.MealPrepPriceTotal +
          this.serviceStyleTotal+
          this.orderDetail?.serviceFee+
          this.modifiedServiceFee -
          this.orderDetail.cardPayment -
          (this._giftRedeemAmount +
            this._couponRedeemAmount +
            (this.orderDetail.cgWallet))).toFixed(2));
        cardAppliedInfo = this.cardAppliedInfo;
        this.orderDetail.cardNumber = this.cardAppliedInfo.CardNo;
        this.orderDetail.isCardExpired = false;
        this.orderDetail.isCardNotFound = false;
      } else {
        cardAppliedInfo = null;
      }

      if (this.payLater && !this.orderDetail.cardNumber) {
        payLaterInfo = {
          payRequestId: Guid.EMPTY,
          amount:
            this.DishesPriceTotal +
            this.GiftPriceTotal +
            this.ComboPriceTotal +
            this.MealPrepPriceTotal +
            this.serviceStyleTotal -
            this.orderDetail.cardPayment -
            (this._giftRedeemAmount +
              this._couponRedeemAmount +
              this._cgWalletRedeemAmount),
        };
      }

      //Order Tip Info
      if (this.tipValue > 0) {
        this.tipAdded = true;
        var tipPrice = Number(
          ((this.DishesPriceTotal +
            this.ComboPriceTotal +
            this.MealPrepPriceTotal +
            this.serviceStyleTotal) *
            this.tipValue) /
          100
        ).toFixed(2);
        if (
          this.orderDetail &&
          this.orderDetail.cardNumber && !this.orderDetail.isCardNotFound &&
          !this.orderDetail.isCardExpired &&
          this.cardAppliedInfo == null
        ) {
          orderTipInfo = {
            price: tipPrice,
            percentage: this.tipValue,
          };
        } else if (this.cardAppliedInfo != null) {
          orderTipInfo = {
            price: tipPrice,
            percentage: this.tipValue,
            creditCardId: this.cardAppliedInfo.StripeCardId,
            stripeCustomerId: this.cardAppliedInfo.StripeCustomerId,
          };
          if (this.cardAppliedInfo.CardAmount == 0) {
            cardAppliedInfo = null;
          }
        } else if (this.orderDetail && this.orderDetail.tipForGenie != null) {
          orderTipInfo = {
            price: tipPrice,
            percentage: this.tipValue,
          };
        } else {
          orderTipInfo = null;
        }
      } else {
        orderTipInfo = null;
      }

      if (this.orderDetail.itemList) {
        this.orderDetail.itemList.forEach((list) => {
          list.instruction = list.instruction;
        });
      }
      if (this.orderDetail.comboItemList) {
        this.orderDetail.comboItemList.forEach((comboList) => {
          comboList.categoryCollection.forEach((category) => {
            category.collection.forEach((collection) => {
              var comboDish = comboList.collection.find(
                (x) =>
                  x.dishId == collection.dishId &&
                  x.comboCategoryId == collection.comboCategoryId
              );
              comboDish.instruction = collection.instruction;
            });
          });
        });
      }

      this.cloneComboItems = [];
      if (this.orderDetail.comboItemList) {
        this.orderDetail.comboItemList.forEach((x) => {
          var model = {
            cusineName: null,
            discount: 0,
            id: x.id,
            itemImage: x.comboBannerImage,
            instruction: null,
            itemId: x.comboId,
            itemName: x.comboName,
            portion: x.portionSize,
            price: x.price,
            menuTypeId: 3,
            collection: x.collection,
            categoryCollection: x.categoryCollection,
            portionPriceList: x.portionPriceJson,
          };
          this.cloneComboItems.push(model);
        });
      }
      if (this.orderDetail.itemList) {
        this.orderDetail.itemList.forEach((x) => {
          x.menuTypeId = 1;
        });
      }
      if (this.orderDetail.mealPrepItemList) {
        this.orderDetail.mealPrepItemList.forEach((x) => {
          x.menuTypeId = 4;
          x.portion = x.portionSize;
        });
      }

      const PaymentModel = {
        OrderId: this.OrderId,
        OrderNo: this.OrderNumber,

        Amount:
          this.DishesPriceTotal +
          this.GiftPriceTotal +
          this.ComboPriceTotal +
          this.MealPrepPriceTotal +
          this.serviceStyleTotal -
          this.orderDetail?.actualAmount,
        scheduleInfo: {
          scheduleDate: this.orderDetail.scheduleDate,
          fromTime: this.orderDetail.fromTime,
          toTime: this.orderDetail.toTime,
          scheduleId: this.orderDetail.avaliablityId,
        },
        addressInfo: {
          addressId: this.orderDetail.addressId,
          addressInstruction: this.orderDetail.addressInstruction,
          address: this.orderDetail.customerAddress,
          addressChange: this.orderDetail.AddressChange,
        },
        CardInfo: cardAppliedInfo,
        CartInfo: {
          CartItem: [
            ...this.orderDetail.itemList,
            ...this.cloneComboItems,
            ...this.orderDetail.mealPrepItemList,
          ],
        },
        GiftInfo: giftDiscountInfo,
        CouponInfo: couponDiscountInfo,
        payLaterOption: payLaterInfo,
        OrderTipInfo: orderTipInfo,
        DietaryInstruction: this.dietaryInstruction,
        IsDietaryAccepted: this.isDietary,
        IsDietaryUpdated: this.isDietaryUpdated,
        DietaryRestrictionCollection: this.isDietary
          ? this.dietaryCollection
          : null,
        ServiceTypeId: this.selectedServiceStyle?.id,
        ServiceStylePrice: this.serviceStyleTotal,
        ServiceStylePortion: this.serviceStylePortion,
        serviceFee:this.modifiedServiceFee,
      };

      let totalOrderAmount =
        this.DishesPriceTotal +
        this.GiftPriceTotal +
        this.ComboPriceTotal +
        this.MealPrepPriceTotal +
        this.serviceStyleTotal -
        (this._giftRedeemAmount +
          this._couponRedeemAmount +
          Math.abs(this._cgWalletRedeemAmount)) +
        (this.alreadySelectedTipValue != this.tipValue ? this.tipValue : 0);
      // IF GIFT AND COUPON ARE INVALID
      if (
        (this.hasGiftCardInvalid || this.hasCouponInvalid) &&
        totalOrderAmount < 0
      ) {
        let message =
          this.hasGiftCardInvalid && !this.hasCouponInvalid
            ? 'Because your Gift Card is expired so please call us at (833) 436-4387.'
            : this.hasCouponInvalid && !this.hasGiftCardInvalid
              ? 'Because your Coupon is expired so please call us at (833) 436-4387.'
              : 'Because your Gift Card & Coupon is expired so please call us at (833) 436-4387.';
        //this.spinner.hide();
        Swal.fire({
          icon: 'error',
          title: 'Oops...',
          text: message,
          allowOutsideClick: false,
          allowEscapeKey: false,
        }).then((result) => {
          this.isSubmitButtonDisabled = false;
          return;
        });
        return;
      }
      // IF NOT PAID WITH CARD
      if (
        this.hasPaymentOnCard &&
        ((PaymentModel.CardInfo == null && PaymentModel.OrderTipInfo == null) ||
          (PaymentModel.CardInfo == null &&
            PaymentModel.OrderTipInfo != null &&
            PaymentModel.OrderTipInfo?.creditCardId == null))
      ) {
        if (this.existingCardList.length > 0 && !this.addNewCardFormSubmit) {
          //this.spinner.hide();
          Swal.fire({
            icon: 'error',
            title: 'Oops...',
            text: 'Please select from the card list.',
            allowOutsideClick: false,
            allowEscapeKey: false,
          }).then((result) => {
            this.isSubmitButtonDisabled = false;
          });
          return;
        } else {
          this.isNewCardSubmit = true;
          return;
        }
      }

      const findDietaryOther = this.dietaryCollection?.find(
        (x) => x.name == 'other'
      );
      if (
        (((!this.orderDetail.cardNumber || this.orderDetail.isCardNotFound || this.orderDetail.isCardExpired) && totalOrderAmount > 0) ||
          (((!this.cardNumberExist && this.orderDetail.isCardNotFound) || this.orderDetail.isCardExpired) && cardAppliedInfo?.CardAmount > 0)) &&
        !this.payLater
      ) {
        this.hasPaymentOnCard = true;
        //this.spinner.hide();
        this.cardNumberExist = true;
        this.isSubmitButtonDisabled = false;
        if (this.isMobileView) {
          window.scrollTo(0, 0);
        }
        if (((!this.cardNumberExist && this.orderDetail.isCardNotFound) || this.orderDetail.isCardExpired) && cardAppliedInfo?.CardAmount > 0) {
          this.orderDetail.cardNumber = null;
        }
      } else if(cardAppliedInfo != null && cardAppliedInfo.CardAmount < 0 && this.orderDetail.isCardExpired){
        this.alertService.error("Order payment source card is expired.");
        this.isSubmitButtonDisabled = false;
        return;
      }else if (
        this.isDietary &&
        this.isDietaryUpdated &&
        !this.dietaryCollection?.find((x: any) => x.isSelected === true)
      ) {
        this.spinner.hide();

        Swal.fire({
          icon: 'error',
          title: 'Oops...',
          text: 'Please add dietary instruction or you can skip this by selecting No.',
          allowEscapeKey: false,
          buttonsStyling: false,
          customClass: {
            confirmButton:
              'button button-orange button-rounded button-min-100 fw600',
          },
        }).then((result: any) => {
          this.isSubmitButtonDisabled = false;
          return;
        });
      } else if (
        this.isDietary &&
        this.isDietaryUpdated &&
        findDietaryOther?.isSelected == true &&
        (findDietaryOther?.otherDescription == null ||
          findDietaryOther?.otherDescription == '')
      ) {
        this.spinner.hide();

        Swal.fire({
          icon: 'error',
          title: 'Oops...',
          text: 'Please add dietary instruction for other option.',
          allowEscapeKey: false,
          buttonsStyling: false,
          customClass: {
            confirmButton:
              'button button-orange button-rounded button-min-100 fw600',
          },
        }).then((result: any) => {
          this.isSubmitButtonDisabled = false;
          return;
        });
      }
      else {
        this.updateOrderEvent(PaymentModel);
      }
    }
  }
  updateOrderEvent(model) {
    if (
      model.scheduleInfo.fromTime == '' ||
      model.scheduleInfo.toTime == '' ||
      model.scheduleInfo.fromTime == null ||
      model.scheduleInfo.toTime == null ||
      model.scheduleInfo.scheduleDate == null ||
      model.scheduleInfo.scheduleDate == null
    ) {
      this.alertService.error('Please select time slot');
      this.isSubmitButtonDisabled = false;
      return true;
    }
    this.manageOrderService
      .UpdateOrder(model)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        if (!result?.data?.success) {
          this.isSubmitButtonDisabled = false;
          Swal.fire({
            icon: 'error',
            title: 'Oops...',
            text: result.data.message,
            allowOutsideClick: false,
            allowEscapeKey: false,
          }).then((result) => {
            if (result.value) {
              // empty
            }
          });
        } else {
          this.obj.apiCalled = true;
          this.obj.isClose = false;
          this.isSubmitButtonDisabled = false;
          this.isNewCardSubmit = false;
          this.closeComponent();
          let resultMessage = result?.data?.message
            ? result.data.message.split('~').join('<br><br>')
            : 'Your order' +
            ' ' +
            model.OrderNo +
            ' ' +
            'has been successfully updated.';
          Swal.fire({
            icon: 'success',
            title: 'Order Update',
            html: resultMessage,
            allowOutsideClick: false,
            allowEscapeKey: false,
          }).then((result) => {
            if (result.value) {
              this.obj.apiCalled = true;
              this.obj.isClose = true;
              this.closeComponent();
              if (document.body.classList.contains('overflow-hidden')) {
                document.body.classList.remove('overflow-hidden');
              }
            }
          });
        }
      });
  }
  get getCouponDiscountAmount(): number {
    return this._couponRedeemAmount;
  }
  checkCouponCodeValid(): void {
    const payload = {
      CouponCode: this.orderDetail.couponCode,
      CustomerId: this.orderDetail.customerId,
    };
    this.manageOrderService
      .validateCouponCode(payload)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        if (result) {
          const hasValidTill =
            Date.parse(moment(result?.data?.validTill).format('MM/DD/YYYY')) <
            Date.parse(moment().format('MM/DD/YYYY'));
          if (
            result?.data?.isActive &&
            !result?.data?.isDeleted &&
            !hasValidTill
          ) {
            this.calculateCouponPrice(result?.data);
          } else {
            this.hasCouponInvalid = true;
            this.newPrice = 0;
            if (this.orderDetail.giftCode != null) {
              this.checkGiftCodeValid();
            }
          }
        } else {
          // alert('Invalid coupon code.');
          this.newPrice = 0;
          if (this.orderDetail.giftCode != null) {
            this.checkGiftCodeValid();
          }
          // else {
          //   this.calculateCGWallet();
          // }
        }
      });
  }
  calculateCouponPrice(result): void {
    const totalItemsPrice =
      this.DishesPriceTotal +
      this.GiftPriceTotal +
      this.ComboPriceTotal +
      this.MealPrepPriceTotal;
    if (totalItemsPrice - this.GiftPriceTotal >= result.minOrderValue) {
      let discountApplied = 0;
      let paymentAmount = 0;
      let couponDiscountredem = 0;
      this._giftRedeemAmount = 0;

      if (result.applicationRuleType == ApplicationRuleType[1].id) {
        this.orderDetail.itemList.forEach((x) => {
          x.discount = 0;
          x.price = x.portion == 4 ? x.price4 : x.price8;
          if (result.items.indexOf(x.itemId) != -1 && x.discount == 0) {
            x.discount =
              result.discountType == this.discountTypes[0].id
                ? result.discountValue
                : (x.price / 100) * result.discountValue;
            x.price = x.price - x.discount;
            discountApplied += x.discount;
          }
        });
      } else if (result.applicationRuleType != ApplicationRuleType[1].id) {
        discountApplied =
          result.discountType == this.discountTypes[0].id
            ? result.discountValue
            : ((totalItemsPrice+this.orderDetail?.serviceFee +this.modifiedServiceFee +this.serviceStyleTotal-
              this.GiftPriceTotal -
              this._giftRedeemAmount) /
              100) *
            result.discountValue;
      }
      if (
        totalItemsPrice+this.orderDetail?.serviceFee +this.modifiedServiceFee +this.serviceStyleTotal -
        this.GiftPriceTotal -
        this._giftRedeemAmount -
        discountApplied >
        0
      ) {
        paymentAmount =
          totalItemsPrice+this.orderDetail?.serviceFee +this.modifiedServiceFee +this.serviceStyleTotal -
          this.GiftPriceTotal -
          this._giftRedeemAmount -
          discountApplied;
      } else {
        paymentAmount = 0;
      }
      couponDiscountredem = Math.abs(
        totalItemsPrice+this.orderDetail?.serviceFee +this.modifiedServiceFee+this.serviceStyleTotal -
        this.GiftPriceTotal -
        this._giftRedeemAmount -
        paymentAmount
      );
      this._couponRedeemAmount = couponDiscountredem;
      this.newPrice = 0;
      if (this.orderDetail.giftCode != null) {
        this.checkGiftCodeValid();
      }
      // else {
      //   this.calculateCGWallet();
      // }
    } else {
      this._couponRedeemAmount = 0;
      if (this.orderDetail.giftCode != null) {
        this.checkGiftCodeValid();
      }
      // else {
      //   this.calculateCGWallet();
      // }
    }
  }
  checkGiftCodeValid(): void {
    this.manageOrderService
      .validateGiftCertificate(this.orderDetail.giftCode)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        if (result) {
          const hasValidTill =
            Date.parse(moment(result?.data?.validTill).format('MM/DD/YYYY')) <
            Date.parse(moment().format('MM/DD/YYYY'));
          if (!result?.data?.isDeleted && !hasValidTill) {
            this._giftRedeemAmount = 0;
            this.calculateGiftPrice(result?.data);
          } else {
            this.hasGiftCardInvalid = true;
            //this.calculateCGWallet();
          }
        }
        // else {
        //   this.calculateCGWallet();
        // }
      });
  }
  calculateGiftPrice(result): void {
    const totalItemsPrice =
      this.DishesPriceTotal +
      this.MealPrepPriceTotal +
      this.GiftPriceTotal +
      this.ComboPriceTotal;
    const totalGiftAmount = this.giftCardDiscount + result.remainingAmount;
    let paymentAmount = 0;
    let giftredemptamt = 0;

    if (
      totalItemsPrice +this.orderDetail?.serviceFee +this.modifiedServiceFee +this.serviceStyleTotal -
      this.GiftPriceTotal -
      this._couponRedeemAmount -
      totalGiftAmount >
      0
    ) {
      paymentAmount =
        totalItemsPrice  +this.orderDetail?.serviceFee+this.modifiedServiceFee+this.serviceStyleTotal -
        this.GiftPriceTotal -
        this._couponRedeemAmount -
        totalGiftAmount;
    } else {
      paymentAmount = 0;
    }
    giftredemptamt = Math.abs(
      totalItemsPrice  +this.modifiedServiceFee+this.orderDetail?.serviceFee+this.serviceStyleTotal -
      this.GiftPriceTotal -
      this._couponRedeemAmount -
      paymentAmount
    );
    this._giftRedeemAmount = giftredemptamt;
  }
  getCGWalletStatus(): void {
    this.manageOrderService
      .GetReferralStats(this.UserId)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        if (res) {
          this.walletStatsModel = res?.data;
          if (this.walletStatsModel.cashWallet > 0) {
          }
          //this.calculateCGWallet();
        }
      });
  }
  // calculateCGWallet(): void {
  //   let paymentAmount = 0;
  //   let cgWalletRedeemAmount = 0;
  //   let totalWalletAmount =
  //     this.cgWalletDiscount + this.walletStatsModel.cashWallet;
  //   const totalItemsPrice =
  //     this.DishesPriceTotal + this.MealPrepPriceTotal + this.GiftPriceTotal + this.ComboPriceTotal;
  //   const totalGiftCouponAmount =
  //     this._giftRedeemAmount + this._couponRedeemAmount;
  //   const totalDiscountedAmount = totalItemsPrice - totalGiftCouponAmount;

  //   if (
  //     (this.walletStatsModel.cashWallet > 0 || this.orderDetail.cgWallet) &&
  //     this.DishesPriceTotal + this.MealPrepPriceTotal + this.GiftPriceTotal + this.ComboPriceTotal !=
  //     this.orderDetail.orderAmount
  //   ) {
  //     if (totalItemsPrice > this.orderDetail.orderAmount) {
  //       let payableAmount = totalItemsPrice - this.orderDetail.orderAmount;
  //       paymentAmount =
  //         totalDiscountedAmount - totalWalletAmount > 0
  //           ? totalDiscountedAmount - totalWalletAmount
  //           : 0;
  //       if (this.walletStatsModel.cashWallet > 0) {
  //         cgWalletRedeemAmount =
  //           payableAmount > this.walletStatsModel.cashWallet
  //             ? this.walletStatsModel.cashWallet
  //             : Math.abs(payableAmount);
  //       }
  //       this._cgWalletRedeemAmount =
  //         cgWalletRedeemAmount + this.cgWalletDiscount;
  //       return;
  //     }
  //     if (totalItemsPrice < this.orderDetail.orderAmount) {
  //       // let payableAmount = totalItemsPrice - this.orderDetail.orderAmount;
  //       // paymentAmount = (totalDiscountedAmount) - totalWalletAmount > 0 ? (totalDiscountedAmount) - totalWalletAmount : 0;
  //       // if (totalItemsPrice > this.orderDetail.cgWallet) {
  //       //   this._cgWalletRedeemAmount = this.orderDetail.cgWallet ? this.orderDetail.cgWallet : 0;
  //       // } else {
  //       //   this._cgWalletRedeemAmount = totalItemsPrice;
  //       // }
  //       if (
  //         this.orderDetail.cgWallet &&
  //         totalDiscountedAmount < this.orderDetail.cgWallet
  //       ) {
  //         this._cgWalletRedeemAmount = totalDiscountedAmount;
  //       } else if (totalDiscountedAmount > this.orderDetail.cgWallet) {
  //         this._cgWalletRedeemAmount = this.orderDetail.cgWallet
  //           ? this.orderDetail.cgWallet
  //           : 0;
  //       } else if (totalDiscountedAmount == this.orderDetail.cgWallet) {
  //         this._cgWalletRedeemAmount = totalDiscountedAmount;
  //       } else {
  //         this._cgWalletRedeemAmount = totalItemsPrice;
  //       }
  //       return;
  //     }
  //     // if (totalDiscountedAmount == this.OrderItem.orderAmount) {
  //     //   return;
  //     // }
  //     // if ((totalItemsPrice - totalGiftCouponAmount) - totalWalletAmount > 0) {
  //     //   paymentAmount = (totalItemsPrice - totalGiftCouponAmount) - totalWalletAmount;
  //     // } else {
  //     //   paymentAmount = 0;
  //     // }
  //     // cgWalletRedeemAmount = Math.abs((totalItemsPrice - totalGiftCouponAmount) - paymentAmount);
  //     // this._cgWalletRedeemAmount = cgWalletRedeemAmount;
  //   } else {
  //     if (this.orderDetail.cgWallet) {
  //       this._cgWalletRedeemAmount = this.orderDetail.cgWallet;
  //     } else {
  //       this._cgWalletRedeemAmount = 0;
  //     }
  //     paymentAmount = 0;
  //   }
  // }
  getTipConfiguration() {
    //const model = {
    //  StatusId: true,
    //};
    this.manageOrderService
      .getTipConfiguration()
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        if (result) {
          this.tipCollection = result?.data;
          var checkedPrice = this.tipCollection.find(
            (x: any) => x.price == this.tipValue
          );
          if (!checkedPrice && this.tipValue > 0) {
            this.otherTipValue = this.tipValue;
          }
        }
      });
  }
  deleteAddedTip() {
    this.tipValue = 0;
    this.otherTipValue = null;
    this.bsModalRef.hide();
    this.hasEditTip = false;
  }
  private lastScroll = 0;
  @HostListener('scroll', ['$event'])
  onElementScroll($event) {
    let st = $event.srcElement.scrollTop;
    let t = st + $event.srcElement.clientHeight;
    if (st > this.lastScroll) {
      this.detectScroll = true;
    } else {
      this.detectScroll = false;
    }
    if (t == $event.srcElement.scrollHeight) {
      this.detectScroll = false;
    }
    this.lastScroll = st <= 0 ? 0 : st;
  }

  showFullInstrucitonToggle(): void {
    this.slicedCharText =
      this.slicedCharText == this.sliceCount ? 2000 : this.sliceCount;
  }

  onChangeDietaryRestriction(toggle): void {
    if (toggle == true) {
      this.checkDieatryInstructionMandate = this.isDietary;
      this.isDietaryUpdated = false;
    }
    if (toggle == false) {
      this.checkDieatryInstructionMandate = this.isDietary;
      this.isDietaryUpdated = true;
    }
    //this.dietaryCollection = null;
  }

  editDietaryRestriction(): void {
    this.hasEditDietary = true;
    if (this.dietaryCollection == null) {
      this.getDietaryInstriction();
    }
  }

  updateServicePortion(service, value) {
    if (value >= 2 && value <= 50) {
      this.isServicePortionNotAdded = false;
      this.isPortionNotInRange = false;
      this.editModeServiceStyle = false;
      this.calculateServiceStylePrice(service, false);
    } else if (value == '') {
      this.isServicePortionNotAdded = true;
      this.isPortionNotInRange = false;
    } else {
      this.isPortionNotInRange = true;
      this.isServicePortionNotAdded = false;
    }
  }

  calculateServiceStylePrice(selectedServiceStyle, flag) {
    this.selectedServiceStyle = selectedServiceStyle;
    let dishportion =
      this.orderDetail.itemList.length > 0
        ? this.getMaxDishPortionSize(this.orderDetail.itemList)
        : 0;
    let comboPortion =
      this.orderDetail?.comboItemList.length > 0
        ? this.getSumComboPortionSize(this.orderDetail?.comboItemList)
        : 0;
    this.maximumPortion = dishportion + comboPortion;
    this.id = selectedServiceStyle?.id;
    this.serviceType = selectedServiceStyle?.name;
    this.serviceStylePrice = selectedServiceStyle?.perPortionPrice;
    //if (flag) {
    //  this.serviceStylePortion = this.maximumPortion;
    //}

    if (
      this.selectedServiceStyle != null &&
      this.serviceStylePortion >= 2 &&
      this.serviceStylePortion <= 50
    ) {
      this.serviceStyleTotal =
        Number(selectedServiceStyle?.perPortionPrice) *
        this.serviceStylePortion;
    } else {
      if (this.serviceStylePortion >= 2 && this.serviceStylePortion <= 50) {
        this.serviceStyleTotal =
          Number(selectedServiceStyle?.perPortionPrice) *
          this.serviceStylePortion;
      }
    }
    if (
      this.orderDetail.couponDiscount &&
      this.orderDetail.couponDiscount > 0
    ) {
      this.checkCouponCodeValid();
    } else if (this.orderDetail.giftCode != null) {
      this.checkGiftCodeValid();
    }
  }
  getSumComboPortionSize(collection) {
    return collection.reduce((sum, a) => sum + a.portionSize, 0);
  }

  getMaxDishPortionSize(collection) {
    return collection.reduce((a, b) => (b.portion >= a.portion ? b : a))
      .portion;
  }

  hidegenieinfo() {
    this.hideGenieInfo = !this.hideGenieInfo;
  }
  showgenieinfo() {
    this.hideGenieInfo = !this.hideGenieInfo;
  }

  editService(event: boolean) {
    this.editModeServiceStyle = event;
  }

  closeEditServicePortion(selectedServiceStyle) {
    this.editModeServiceStyle = false;
    this.serviceStylePortion = this.orderDetail.servicePortion;
    this.serviceStyleTotal =
      Number(selectedServiceStyle?.perPortionPrice) * this.serviceStylePortion;
    this.isServicePortionNotAdded = false;
    this.isPortionNotInRange = false;
  }

  checkInputValue(value: number): number {
    let val = 0;
    if (value > 100) {
      val = 100;
    } else if (value === 0) {
      val = 0;
    } else {
      val = value;
    }
    return val;
  }

  ngOnDestroy(): void {
    // document.getElementById('mainWrapper').classList.remove('bgWhite');
    if (document.body.classList.contains('overflow-hidden')) {
      document.body.classList.remove('overflow-hidden');
    }
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }
  get OrderTotal(): number {
    return this.orderDetail?.actualAmount;
  }

  get serviceFeePercent(){
    return WindowRef.identity.serviceFeePercent;
  }

  get modifiedServiceFee(): number {
    if (this.orderDetail?.serviceFee===0) {
      return 0;
    }
    else {
      if(this.additionalCartVal>0){
      const serviceFee = ((this.serviceFeePercent / 100) * (this.additionalCartVal));
     return Number(serviceFee.toFixed(2));}
     else{
      return 0;
     }
    }
  }
}