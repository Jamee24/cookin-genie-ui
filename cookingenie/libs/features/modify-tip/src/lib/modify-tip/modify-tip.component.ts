import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BillingComponent } from '@cookingenie/billing';
import { SummaryCartAction, SummaryCartActionEvent } from '@cookingenie/card';
import { TipFormComponent } from '@cookingenie/tip-form';
import { ToastrService } from '@cookingenie/toastr';
import { SpinnerService } from '@cookingenie/ui/spinner';
import { IOrderListItem, SessionStorageService, OrderService, CardsService, BillingCard, getFormattedGenieName, TipForGenie, TipFormData, calucateTipAmount } from '@cookingenie/utility';
import { Observable, Subject, of, takeUntil, timer } from 'rxjs';

@Component({
  selector: 'cg-modify-tip',
  templateUrl: './modify-tip.component.html',
  styleUrls: ['./modify-tip.component.scss'],
})
export class ModifyTipComponent implements OnInit, OnDestroy {

  @ViewChild('billingComponentRef') billingComponentRef!: BillingComponent;
  @ViewChild('tipFormComponentRef') tipFormComponentRef!: TipFormComponent;
  private orderId = '';
  private tipAmount = 0;
  private tipSelectedValue = 0;
  // public orderItemData = {} as IOrderListItem;
  public orderData: any = null;
  public addNewCardVisible = false;
  public selectedcard: BillingCard | null = null;
  public selectCardVisible = false;
  public creditCardInfo = {
    creditCardId: '',
    customerStripId: ''
  }
  public isOrderDetailLoaded$ = false
  public showTipDeleteOption = false;
  public tipForGenieData = {} as TipFormData;
  public isUpdating = false;
  public totalTipAmount = 0
  public isValidTip = true;
  public orderDate = '';
  public orderStatus = 0;
  public tipAdded = false;
  private ngUnsubscribe$ = new Subject();

  constructor(
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private sessionStorageService: SessionStorageService,
    private orderService: OrderService,
    private cardService: CardsService,
    private alertService: ToastrService,
    private spinnerService: SpinnerService,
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
          this.orderData.itemList.map((x: any, index: number) => {
            x.portionPriceJson = x.portionPriceList;
            x.menuItemName = x.itemName;
            x.menuItemId = x.itemId;
            x.cuisineName = x.cusineName;
            x.discountPrice = x.discount;
            x.instructionNote = x.instruction;
            x.imagePath = x.itemImage;
            x.portionSize = x.portion
            delete x.portionPriceList;
            delete x.itemName;
            delete x.itemId;
            delete x.cusineName;
            delete x.instruction;
            delete x.itemImage;
            delete x.portion;
          });
          this.creditCardInfo.creditCardId = this.orderData.stripCreditCardId;
          this.totalTipAmount = this.calculateTotalTipAmount() + (this.orderData.serviceStylePrice ? this.orderData.serviceStylePrice : 0);
          this.tipForGenieData.amount = this.totalTipAmount;
          if (this.orderData.tipForGenie) {
            this.tipForGenieData.tipId = this.orderData.tipForGenie.orderTipId;
            this.tipForGenieData.tipPercentage = this.orderData.tipForGenie.percentage;
            this.tipForGenieData.tipAmount = this.orderData.tipForGenie.price;
            this.showTipDeleteOption = true;
            if (this.orderData.tipForGenie.status === 1) {
              this.isValidTip = false;
              this.alertService.error("Link expired - The modify tip link expires after 48 hrs of tip added");
            } else {
              this.isValidTip = true;
            }
          }
          if (this.orderData.mealPrepItemList.length > 0) {
            this.orderData.mealPrepItemList[0].mealPrepPortionPriceJson.map((x: any) => {
              if (x.portion === this.orderData.mealPrepItemList[0].portionSize) {
                x.isOrderPortion = true;
              }
            });
          }
          this.isOrderDetailLoaded$ = true;
          timer(1000).subscribe(() => {
            this.getcardList();
          });
        }
      });
  }

  getcardList(): void {
    if (this.billingComponentRef) {
      const list: BillingCard[] = this.billingComponentRef.cardCollection;
      if (list.length > 0) {
        const found = list.find((x: any) => x.creditCardId === this.creditCardInfo.creditCardId);
        this.creditCardInfo.customerStripId = found ? found.customerStripId : list[0].customerStripId;
      } else {
        this.addNewCardVisible = true;
      }
    }
    // this.cardService.getCreditCardList(userId)
    //   .pipe(takeUntil(this.ngUnsubscribe$))
    //   .subscribe((result) => {
    //     if (result.data.length > 0) {
    //       const found = result.data.find((x: any) => x.creditCardId === this.creditCardInfo.creditCardId);
    //       this.creditCardInfo.customerStripId = found ? found.customerStripId : result[0].customerStripId;
    //     } else {
    //       this.addNewCardVisible = true;
    //     }
    //   });
  }

  onCardSelection(event: BillingCard): void {
    if (event) {
      // this.selectedcard = event;
      // this.creditCardInfo.creditCardId = event.creditCardId;
      // this.creditCardInfo.customerStripId = event.customerStripId;
      // this.selectCardVisible = false;
      // this.addNewCardVisible = false;

      this.spinnerService.hideSpinner();
      this.setSelectedCardInfo(event);
      this.checkCardExpiryForTip(event);
    }
  }

  setSelectedCardInfo(card: BillingCard): void {
    this.selectedcard = card;
    this.creditCardInfo.creditCardId = card.creditCardId;
    this.creditCardInfo.customerStripId = card.customerStripId;
  }

  resetSelectedCardInfo(): void {
    this.selectedcard = null;
    this.creditCardInfo = {
      creditCardId: '',
      customerStripId: ''
    };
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
      orderStatus: this.orderData.orderStatusId
    }
    this.cardService.getIsCardExpired(model)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe({
        next: (res) => {
          if (res?.data) {
            this.resetSelectedCardInfo();
          } else {
            this.selectCardVisible = false;
            this.addNewCardVisible = false;
          }
          this.spinnerService.hideSpinner();
        }, error: (err) => {
          if (err?.message?.message) {
            this.alertService.error(err.message.message);
          }
          this.spinnerService.hideSpinner();
          this.resetSelectedCardInfo();
        }
      });
  }

  onSubmit(): void {
    this.isUpdating = true;
    this.tipAdded = true;
    this.getTipFormValue();
    if (!this.tipAmount && !this.tipSelectedValue) {
      this.alertService.warning('Please select tip');
      this.isUpdating = false;
      return;
    }
    if (this.addNewCardVisible) {
      this.selectedcard = null;
      this.selectCardVisible = true;
      timer(500).subscribe(() => {
        if (this.billingComponentRef) {
          this.billingComponentRef.openCardForm(null);
        }
      });
    }
    if (this.orderData.tipForGenie) {
      this.updateTipCommand();
    } else {
      if ((!this.orderData.stripCreditCardId || this.orderData.isCardNotFound || this.orderData.isCardExpired) && !this.selectedcard) {
        // this.hasButtonDisabled = true;
        this.isUpdating = false;
        this.selectCardVisible = true;
        // if (this.addNewCardVisible) {
        //   // this.addCardFromComponent.onSubmit();
        // }
      } else if (this.orderData.stripCreditCardId || this.selectedcard) {
        this.addtipCommand();
      } else {
        // this.getCardDetail();
      }
    }
  }

  onBack() {
    this.router.navigate(['/user/orders']);
  }

  getTipFormValue(): void {
    if (this.tipFormComponentRef) {
      this.tipFormComponentRef.onSubmit();
      this.tipAmount = this.tipFormComponentRef.tipModel.amount;
      this.tipSelectedValue = this.tipFormComponentRef.tipModel.tipValue;
    }
  }

  addtipCommand() {
    const model = {
      OrderId: this.orderId,
      Price: this.tipAmount,
      Percentage: this.tipSelectedValue,
      CreditCardId: this.creditCardInfo.creditCardId,
      StripeCustomerId: this.creditCardInfo.customerStripId,
    };
    this.orderService.addOrderTip(model)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe(result => {
        this.alertService.success("Order tip value has been added successfully");
        this.router.navigate(['/user/orders']);
        this.isUpdating = false;
      });
  }

  updateTipCommand() {
    const model = {
      OrderId: this.orderId,
      Amount: this.tipAmount,
      TipValue: this.tipSelectedValue
    };
    this.orderService.updateOrderTip(model)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe(result => {
        this.isUpdating = false;
        if (result) {
          this.alertService.success("Order tip value has been updated successfully");
          this.router.navigate(['/user/orders']);
        } else {
          this.alertService.error("Something went wrong");
        }
      });
  }

  confirmDelete(event: boolean): void {
    if (event) {
      this.orderService.cancelOrderTip(this.orderId)
        .pipe(takeUntil(this.ngUnsubscribe$))
        .subscribe(result => {
          this.alertService.success("Order tip has been removed successfully");
          this.tipFormComponentRef.DeleteConfirmationModal.closeModal();
          this.router.navigate(['/user/orders']);
          return;
        });
    }
  }

  handleCartChanges(changes: SummaryCartActionEvent): void {
    if (changes.type === SummaryCartAction.VIEW_MENU) {
      this.router.navigate(['/genie', getFormattedGenieName(this.orderData.chefName), this.orderData.chefId]);
    }
  }

  calculateTotalTipAmount(): number {
    const itemTotal = this.orderData.itemList.length > 0 ? this.orderData.itemList.reduce((sum: number, { price }: { price: number }) => sum + price, 0) : 0;
    const comboTotal = this.orderData.comboItemList.length > 0 ? this.orderData.comboItemList.reduce((sum: number, { price }: { price: number }) => sum + price, 0) : 0;
    const mealPrepTotal = this.orderData.mealPrepItemList.length > 0 ? this.orderData.mealPrepItemList.reduce((sum: number, { price }: { price: number }) => sum + price, 0) : 0;
    return itemTotal + comboTotal + mealPrepTotal;
  }

  handleTipChange(value: any): void {
    this.tipForGenieData.tipAmount = calucateTipAmount(value, this.totalTipAmount, 0);
  }

  ngOnDestroy(): void {
    this.sessionStorageService.removeData('order_stored_data');
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }
}
