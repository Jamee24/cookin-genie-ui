import { Component, Input, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { selectUserData } from '@cookingenie/data-store';
import { ServiceStyleFormComponent } from '@cookingenie/forms';
import { BillingCard, CardInfo, CouponInfo, FadeInAnimation, FoodPreferenceService, GiftCardInfo, IDietary, IOrderListItem, IServiceStyle, OrderService, SessionStorageService, WalletInfo, getFormattedGenieName } from '@cookingenie/utility';
import { Store, select } from '@ngrx/store';
import { Subject, takeUntil, timer } from 'rxjs';
import { BillingComponent } from '@cookingenie/billing';
import { ToastrService } from '@cookingenie/toastr';
import { DietaryComponent } from '@cookingenie/dietary';
import { SummaryCartAction, SummaryCartActionEvent, SummaryServiceStyle } from '@cookingenie/card';

const INSUFFICIENT_FUNDS = "Insufficient funds, Please try with another card";

@Component({
  selector: 'cg-modify-experience',
  templateUrl: './modify-experience.component.html',
  styleUrls: ['./modify-experience.component.scss'],
  animations: [FadeInAnimation]
})
export class ModifyExperienceComponent implements OnInit, OnDestroy {

  @ViewChild('serviceStyleElementRef') serviceStyleElementRef!: ServiceStyleFormComponent;
  @ViewChild('dietaryFormComponentRef', { static: false }) dietaryFormComponentRef!: DietaryComponent
  @ViewChild('billingComponentRef') billingComponentRef!: BillingComponent;
  public dietaryCollection: IDietary[] = [];
  private ngUnsubscribe$ = new Subject();
  public orderData: any = null;
  public orderId = '';
  public addNewCardVisible = false;
  public selectedcard: BillingCard | null = null;
  public selectCardVisible = false;
  public creditCardInfo = {
    creditCardId: '',
    customerStripId: ''
  }
  public giftInfo: GiftCardInfo = { giftCardId: '', giftCardDiscount: 0, giftCode: '' };
  public couponInfo: CouponInfo = { couponId: '', couponDiscount: 0, couponCode: '' };
  public walletInfo: WalletInfo = { amount: 0 };
  public cardInfo: CardInfo = { stripeCardId: '', stripeCustomerId: '', cardNo: '', cardAmount: 0 };
  public orderAmount = 0;
  public couponDiscount = 0;
  public giftCardDiscount = 0;
  public walletDiscount = 0;
  public remainingAmount = 0;
  public modifiedServiceFee=0;
  public inititalCartVal=0;
  public additionalAmount=0;
  public cardAmount = 0;
  public isSummaryLoaded = false;
  public serviceInfo: SummaryServiceStyle | null = null;
  public purchasedGiftCardAmount = 0;
  public orderDate = '';
  public orderStatus = 0;
  public tipAdded = false;
  public isDisabled = true;
  private initialDietary = '';

  constructor(
    private foodPreferenceService: FoodPreferenceService,
    private store$: Store,
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private sessionStorageService: SessionStorageService,
    private orderService: OrderService,
    private alertService: ToastrService,
  ) {
    this.activatedRoute.params
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((param: any) => {
        this.orderId = param['orderId'];
      });
  }

  ngOnInit(): void {
    this.getOrderDetail();
  }

  getOrderDetail(): void {
    this.orderService.GetOrderDetail(this.orderId)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe(res => {
        if (res && res.data) {
          this.orderData = res.data;
          this.orderDate = this.orderData.scheduleDate;
          this.orderStatus = this.orderData.orderStatusId;
          if (this.orderData.tipForGenie != null) {
            this.tipAdded = true;
          }
          this.orderData.itemList.forEach((item: any) => {
            const findIndex = item.portionPriceList.findIndex((x: any) => x.portion == item.portion);
            if (findIndex != -1)
              item.portionPriceList[findIndex].isOrderPortion = true;
          });
          this.orderData.comboItemList.forEach((item: any) => {
            const findIndex = item.portionPriceJson.findIndex((x: any) => x.portion == item.portionSize);
            if (findIndex != -1)
              item.portionPriceJson[findIndex].isOrderPortion = true;
          });
          this.dietaryCollection = this.orderData?.dietaryRestrictionCollection;
          this.orderData.itemList.map((x: any, index: number) => {
            x.portionPriceJson = x.portionPriceList;
            x.menuItemName = x.itemName;
            x.menuItemId = x.itemId;
            x.cuisineName = x.cusineName;
            x.discountPrice = x.discount;
            x.instructionNote = x.instruction;
            x.imagePath = x.itemImage;
            x.portionSize = x.portion;
          });
          if (this.orderData.mealPrepItemList.length > 0) {
            this.orderData.mealPrepItemList[0].mealPrepPortionPriceJson.map((x: any) => {
              if (x.portion === this.orderData.mealPrepItemList[0].portionSize) {
                x.isOrderPortion = true;
              }
            });
          }
          this.isSummaryLoaded = true;
          this.purchasedGiftCardAmount = this.orderData.giftItemList.reduce((sum: any, a: any) => sum + a.price, 0);
          this.getServiceStyle();
          this.getExistingOrderPaymentDetails();
        }
      });
  }

  get getDietary() {
    return this.dietaryFormComponentRef ? this.serviceStyleElementRef.serviceStyleForm.value.serviceStyle : null;
  }

  get checkD() {
    return this.dietaryFormComponentRef.onDietaryCheckboxChange
  }

  getExistingOrderPaymentDetails() {
    this.orderAmount = this.orderData.orderAmount + this.orderData.serviceStylePrice - this.purchasedGiftCardAmount;
    this.inititalCartVal=this.orderAmount;
    if (this.orderData.couponId != null) {
      this.couponInfo = {
        couponCode: this.orderData.couponCode,
        couponDiscount: this.orderData.couponDiscount,
        couponId: this.orderData.couponId,
      }
      this.couponDiscount = this.orderData.couponDiscount;
    }
    if (this.orderData.giftId != null) {
      this.giftInfo = {
        giftCode: this.orderData.giftCode,
        giftCardDiscount: this.orderData.giftCardDiscount,
        giftCardId: this.orderData.giftId,
      }
      this.giftCardDiscount = this.orderData.giftCardDiscount;
    }
    if (this.orderData.cgWallet != null) {
      this.walletInfo = {
        amount: this.orderData.cgWallet,
      }
      this.walletDiscount = this.orderData.cgWallet;
    }
    if (this.orderData.stripCreditCardId != null) {
      this.cardInfo = {
        stripeCardId: this.orderData.stripCreditCardId,
        stripeCustomerId: this.orderData.stripCreditCardId,
        cardNo: this.orderData.cardNumber,
        cardAmount: this.orderData.cardPayment,
      }
      this.cardAmount = this.orderData.cardPayment;
    }
  }

  getPaymentDetail() {
    this.isDisabled = true;
    const serviceValue = this.serviceStyleElementRef.serviceStyleForm.value.serviceStyle;
    const orderItem: any[] = [];
    if (this.orderData.itemList.length > 0) {
      this.orderData.itemList.forEach((item: any) => {
        const portionPrice = item.portionPriceJson.find((x: any) => x.isOrderPortion == true);
        const model = {
          ItemId: item.menuItemId,
          Portion: portionPrice.portion,
          Price: portionPrice.price,
        }
        orderItem.push(model);
      })
    }

    if (this.orderData.comboItemList.length > 0) {
      const comboDishList: any[] = [];
      this.orderData.comboItemList[0].collection.forEach((item: any) => {
        const model = {
          DishId: item.dishId,
          Instruction: item.instruction,
          IsExtraDish: item.isExtraDish,
          Price: item.price
        }
        comboDishList.push(model);
      });
      const model = {
        ItemId: this.orderData.comboItemList[0].comboId,
        Price: this.orderData.comboItemList[0].price,
        Portion: this.orderData.comboItemList[0].portionSize,
        ComboItems: comboDishList,
      }
      orderItem.push(model);
    }

    if (this.orderData.giftItemList.length > 0) {
      this.orderData.giftItemList.forEach((gift: any) => {
        const model = {
          ItemId: gift.giftId,
          Portion: 1,
          Price: gift.price
        }
        orderItem.push(model);
      });
    }

    const payload = {
      OrderId: this.orderId,
      ServiceStyle: {
        Id: serviceValue.id,
        Portion: serviceValue.servicePortion,
        Price: serviceValue.servicePortion * serviceValue.servicePrice,
      },
      GiftInfo: this.giftInfo.giftCardDiscount != 0 ? this.giftInfo : null,
      CouponInfo: this.couponInfo.couponDiscount != 0 ? this.couponInfo : null,
      CardPayment: this.orderData.cardPayment,
      IsWalletUse: false,
    }

    this.orderService.getModifyOrderPaymentCalculation(payload)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe(payment => {
        this.remainingAmount = payment.data.cardAmount;
        this.cardAmount = payment.data.cardAmount;
        this.couponDiscount = payment.data.couponAmount > 0 ? payment.data.couponAmount : this.couponDiscount + payment.data.couponAmount;
        this.giftCardDiscount = payment.data.giftAmount > 0 ? payment.data.giftAmount : this.giftCardDiscount + payment.data.giftAmount;
        this.walletDiscount = payment.data.cgWallet != 0 ? payment.data.cgWallet : this.walletDiscount;
        this.orderAmount = payment.data.orderAmount != 0 ? payment.data.orderAmount - this.purchasedGiftCardAmount : this.orderAmount;
        this.modifiedServiceFee=payment.data.serviceFee;
        this.additionalAmount=payment.data.additionalAmount;
        this.isDisabled = false;
      });
  }

  getServiceFormData(event: IServiceStyle): void {
    if (event) {
      this.isDisabled = false;
      this.getServiceStyle(event)
      this.getPaymentDetail();
    }
  }

  getServiceStyle(data?: IServiceStyle) {
    this.serviceInfo = {
      id: data ? data.id : this.orderData.serviceStyleId,
      serviceType: data ? data.serviceType : this.orderData.serviceType,
      servicePrice: data ? data.servicePrice : this.orderData.serviceStylePrice / this.orderData.servicePortion,
      person: data ? data.servicePortion : this.orderData.servicePortion
    }
  }

  onCardSeletion(event: BillingCard): void {
    if (event) {
      this.selectedcard = event;
      this.cardInfo.stripeCardId = event.creditCardId;
      this.cardInfo.stripeCustomerId = event.customerStripId;
      this.cardInfo.cardNo = event.number;
      this.addNewCardVisible = false;
    }
  }

  getcardList(): void {
    if (this.billingComponentRef) {
      const list: BillingCard[] = this.billingComponentRef.cardCollection;
      if (list.length > 0) {
        const found = list.find((x: any) => x.creditCardId === this.creditCardInfo.creditCardId);
        this.cardInfo.stripeCardId = found ? found.customerStripId : list[0].customerStripId;
        this.creditCardInfo.customerStripId = found ? found.customerStripId : list[0].customerStripId;
        this.cardInfo.cardNo = found ? found.number : list[0].number;
      } else {
        this.addNewCardVisible = true;
      }
    }
  }

  handleSubmit(): void {
    this.isDisabled = true;
    const serviceValue = this.serviceStyleElementRef.serviceStyleForm.value.serviceStyle;
    const dietaries = this.dietaryFormComponentRef.dietaryForm.value.dietaries;

    if (this.addNewCardVisible) {
      this.selectedcard = null;
      this.selectCardVisible = true;
      this.isDisabled = false;
      timer(500).subscribe(() => {
        if (this.billingComponentRef) {
          this.billingComponentRef.openCardForm(null);
        }
      });
    }
    if (this.remainingAmount > 0 && (!this.orderData.stripCreditCardId || this.orderData.isCardNotFound || this.orderData.isCardExpired) && !this.selectedcard) {
      this.selectCardVisible = true;
      this.isDisabled = false;
    } else if (this.remainingAmount < 0 && this.orderData.isCardExpired) {
      this.alertService.error("Your payment source card is expired. Please contact to CookinGenie support.");
      this.isDisabled = false;
      return;
    } else {
      const serviceStyle = {
        Id: serviceValue.id,
        Portion: serviceValue.servicePortion,
        Price: serviceValue.servicePrice,
      }
      this.couponInfo.couponDiscount = this.couponDiscount;
      this.giftInfo.giftCardDiscount = this.giftCardDiscount;
      this.cardInfo.cardAmount = this.cardAmount;
      this.walletInfo.amount = this.walletDiscount;
      const payload = {
        OrderId: this.orderId,
        DietaryRestrictionCollection: dietaries,
        GiftInfo: this.giftInfo.giftCardDiscount != 0 ? this.giftInfo : null,
        CouponInfo: this.couponInfo.couponDiscount != 0 ? this.couponInfo : null,
        IsWalletUse: false,
        CardInfo: this.cardInfo.stripeCustomerId ? this.cardInfo : null,
        ServiceStyle: (this.orderData.comboItemList.length > 0 || this.orderData.itemList.length > 0) ? serviceStyle : null,
      }
      
      this.orderService.updateOrderServiceAndDietary(payload)
        .pipe(takeUntil(this.ngUnsubscribe$))
        .subscribe({
          next: (res) => {
            if (res) {
              this.alertService.success('Order experience updated successfully!');
              this.router.navigate(['/user/orders']);
              this.isDisabled = false;
            }
          }, error: (err) => {
            if (err?.message?.message) {
              this.alertService.error(err.message.message);
              if (err.message.message === INSUFFICIENT_FUNDS) {
                this.selectCardVisible = true;
              }
            }
            this.isDisabled = false;
          }
        });
    }
  }

  onBack() {
    this.router.navigate(['/user/orders']);
  }

  handleCartChanges(changes: SummaryCartActionEvent): void {
    if (changes.type === SummaryCartAction.VIEW_MENU) {
      this.router.navigate(['/genie', getFormattedGenieName(this.orderData.chefName), this.orderData.chefId]);
    }
  }

  handleDietaryValue(data: any): void {
    const otherField = data.dietaries.find((x: any) => x.name === 'other');
    if (otherField.isSelected && !otherField.otherDescription) {
      this.isDisabled = true;
    } else {
      this.isDisabled = false;
    }
  }

  // ON DESTROY UNSUBSCRIBE THE SUBSCRIPTION
  ngOnDestroy(): void {
    this.sessionStorageService.removeData('order_stored_data');
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }

}
