/* eslint-disable @typescript-eslint/no-explicit-any */
import { Component, EventEmitter, Input, OnDestroy, OnInit, Output, TemplateRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgxSpinnerService } from 'ngx-spinner';
import { ToastrService } from 'ngx-toastr';
import { BsModalRef, BsModalService, ModalModule, ModalOptions } from 'ngx-bootstrap/modal';
import { ManageOrderService, FadeInAnimation, TokenService, EncryptKey, calucateTipAmount, IOrders, NumericDirective } from '@cookingenie/utility';
import { Subject, debounceTime, distinctUntilChanged, takeUntil } from 'rxjs';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators, } from '@angular/forms';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatSelectModule} from '@angular/material/select';
import { Guid } from 'guid-typescript';
import * as moment from 'moment';
import { NgxMaskDirective, NgxMaskPipe, provideNgxMask } from 'ngx-mask';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-tip-dialog',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule, NgxMaskDirective, NgxMaskPipe, NumericDirective, MatFormFieldModule, MatInputModule, MatSelectModule, ModalModule],
  providers: [provideNgxMask()],
  templateUrl: './tip-dialog.component.html',
  styleUrl: './tip-dialog.component.scss',
  animations: [FadeInAnimation],
})
export class TipDialogComponent implements OnInit, OnDestroy {
  // @ViewChild('addCardFromComponent') addCardFromComponent: AddCardFormComponent;
  @Input() title = '';
  @Input() orderDetail = {} as IOrders;
  @Input() tipDetail: any;
  @Input() userId: any;
  @Input() orderTipAmout: any;

  @Output() emitCallOrderList = new EventEmitter();
  @Output() emitCloseEvent = new EventEmitter();
  private closeObj = { hasApiCalled: false, hasClose: false };

  public tipCollection: any = [];
  public disableCondition = true;
  public selectedTipValue = 0;
  public checkedTipValue = 0;
  public otherTipValue:any = null;
  public decimalAccept = 2;
  public tipOtherValueUpdate = new Subject<any>();
  public selectedcard: any = null;
  public selectCardVisible = false;
  public cardList: any = [];
  public disableConfirmButton = true;
  public encryptKey = EncryptKey;
  public addNewCardVisible = false;
  public hasButtonDisabled = false;
  public currentUserId: any;
  private ngUnsubscribe$ = new Subject();
  public customerStripId: any;
  public months = [];
  public years = [];
  public tipOrderDetail = null;
  public bsModalRef!: BsModalRef;

  public addCardForm!: FormGroup;
  public tipAmount = 0;
  public orderDate = '';
  public orderStatus = 0;
  public isCardExpired = true;

  constructor(
    private manageOrderService: ManageOrderService,
    // private cardService: CardService,
    private tokenService: TokenService,
    private alertService: ToastrService,
    private bsModalService: BsModalService,
    private ngxSpinnerService: NgxSpinnerService,
    private fb: FormBuilder
  ) {
    this.tipOtherValueUpdate
      .pipe(debounceTime(500), distinctUntilChanged())
      .subscribe((value) => {
        this.onChangeOtherTipValue(value);
      });
  }

  ngOnInit(): void {
    this.getOrderDetail();
    this.getLoggedInUserDetail();
    this.getyears();
    this.getMonths();
    this.initAddCardForm();
    this.getTipConfiguration();
    if (this.tipDetail != null) {
      this.selectedTipValue = this.tipDetail.percentage;
      this.tipAmount = calucateTipAmount(this.selectedTipValue, this.orderTipAmout, 0);
    }
  }

  getOrderDetail(): void {
    this.manageOrderService
      .GetOrderDetail(this.orderDetail.orderInfo.orderId)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        if (res) {
            this.tipOrderDetail = res?.data;
            this.disableConfirmButton = false;

        }
      });
  }

  getMonths(): void {
    this.months = [];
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
    this.years = [];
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
  initAddCardForm(): void {
    this.addCardForm = this.fb.group({
      number: ['', Validators.required],
      cardName: ['', Validators.required],
      expYear: ['', Validators.required],
      expMonth: ['', Validators.required],
      cvc: [
        '',
        [Validators.required, Validators.minLength(3), Validators.maxLength(4)],
      ],
      addressZipCode:['',[Validators.pattern(/^\d{5}$/)]],
      userId: Guid.EMPTY,
    });
  }

  closeComponent(): void {
    this.emitCloseEvent.emit(this.closeObj);
  }

  getTipConfiguration() {
    this.manageOrderService
      .getTipConfiguration()
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        if (result) {
          this.tipCollection = result?.data;
          if (this.selectedTipValue) {
            const find = this.tipCollection.find((x:any) => x.price == this.selectedTipValue);
            if (!find) {
              this.otherTipValue = this.selectedTipValue;
            }
          }
        }
      });
  }

  onChangeTipValue(event: any): void {
    this.checkCardExpiryForTip(event);
  }

  calculateTipValue(event: any):void{
    const val = event.target.value;
    if (event.target.checked) {
      this.checkedTipValue = val;
      this.selectedTipValue = val;
      this.tipAmount = calucateTipAmount(this.selectedTipValue, this.orderTipAmout, 0);
    } else {
      this.checkedTipValue = 0;
      this.selectedTipValue = 0;
    }
    this.otherTipValue = null;
  }

  onChangeOtherTipValue(value: any) {
    const val = this.checkInputValue(Number(value));
    if (val > 0) {
      this.otherTipValue = val;
      this.selectedTipValue = val;
      this.tipAmount = calucateTipAmount(this.selectedTipValue, this.orderTipAmout, 0);
    } else {
      this.otherTipValue = null;
      this.selectedTipValue = 0;
    }
    this.checkedTipValue = 0;
  }

  checkCardExpiryForTip(event: any) {
    this.ngxSpinnerService.show();
    const model = {
      expMonth: this.tipOrderDetail?.cardExpiryMonth,
      expYear: this.tipOrderDetail?.cardExpiryYear,
      orderDate: this.tipOrderDetail?.scheduleDate,
      orderStatus: this.tipOrderDetail?.orderStatusId,
    };
    this.manageOrderService
      .getIsCardExpired(model)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe({
        next: (res) => {
          if (!res?.data) {
            this.ngxSpinnerService.hide();
            this.calculateTipValue(event);
          }
        },error: (err) => {
          this.ngxSpinnerService.hide();
          this.selectedTipValue=0;
          if (err?.message?.message) {
            this.alertService.error('Tip cannot be added as the card will expire by the time of tip deduction.');
          }
        },
      });
  }

  getLoggedInUserDetail(): void {
    this.getcardList(this.userId);
  }

  getcardList(userId?: any): void {
    this.manageOrderService
      .getCustomerCard(userId)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result: any) => {
        if (result?.data?.length > 0) {
          this.cardList = result?.data;
          this.customerStripId = result?.data[0].customerStripId;
        } else {
          this.cardList = [];
          this.addNewCardVisible = true;
        }
      });
  }

  removeSpaceFromCardName(str: string) {
    const s = str.replace(/\s/g, '').toLowerCase();
    return `./assets/images/icons/cards/${s}.svg`;
  }
  goback() {
    if (this.cardList.length > 0) {
      this.addNewCardVisible = !this.addNewCardVisible;
    } else {
      this.addNewCardVisible = true;
    }
    this.selectedcard = null;
    this.hasButtonDisabled = true;
  }
  addNewCard(): void {
    this.addNewCardVisible = !this.addNewCardVisible;
    this.hasButtonDisabled = false;
    this.selectedcard = 'aa';
  }

  cancelOrderTipEvent(): void {
    this.manageOrderService.cancelOrderTip(this.orderDetail.tipForGenie.orderId)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe(() => {
        this.alertService.success('Order tip has been removed successfully');
        this.emitCallOrderList.emit(true);
        this.closeComponent();
        this.ngxSpinnerService.hide();
        return;
      });
  }

  confirmToPayTip() {
    if (this.addNewCardVisible) {
      this.selectedcard = null;
    }
    if (this.tipDetail != null) {
      this.updateTipCommand();
    } else {
      if ((!this.tipOrderDetail.cardNumber || this.tipOrderDetail.isCardNotFound || this.tipOrderDetail.isCardExpired) && !this.selectedcard) {
        this.hasButtonDisabled = true;
        //this.getLoggedInUserDetail();
        this.selectCardVisible = true;
        if (this.selectCardVisible && this.addNewCardVisible) {
          // this.addCardFromComponent.onSubmit();
          this.savecard();
        }
      } else if (this.tipOrderDetail.cardNumber && !this.tipOrderDetail.isCardNotFound && !this.tipOrderDetail.isCardExpired) {
        this.addtipCommand();
      } else if (this.selectedcard) {
        const model = {
          OrderId: this.orderDetail.orderInfo.orderId,
          Price: (this.orderTipAmout * this.selectedTipValue) / 100,
          Percentage: this.selectedTipValue,
          CreditCardId: this.selectedcard.id,
          StripeCustomerId: this.selectedcard.customerStripId,
        };
        this.manageOrderService.addOrderTip(model)
        .pipe(takeUntil(this.ngUnsubscribe$))
        .subscribe(() => {
          this.alertService.success(
            'Order tip value has been added successfully'
          );
          this.emitCallOrderList.emit(true);
          this.closeComponent();
        });
      } else {
        this.getCardDetail();
      }
    }
  }

  getCardDetail() {
    this.manageOrderService
      .getCustomerCard(this.userId)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result: any) => {
        if (result) {
          this.cardList = result?.data;
          this.customerStripId = result?.data[0].customerStripId;
          this.addtipCommand();
        } else {
          this.cardList = [];
        }
      });
  }
  updateTipCommand() {
    const model = {
      OrderId: this.orderDetail.orderInfo.orderId,
      Amount: (this.orderTipAmout * this.selectedTipValue) / 100,
      TipValue: this.selectedTipValue,
    };
    this.manageOrderService.editOrderTip(model)
    .pipe(takeUntil(this.ngUnsubscribe$))
    .subscribe((result) => {
      if (result?.data) {
        this.alertService.success(
          'Order tip value has been updated successfully'
        );
        this.emitCallOrderList.emit(true);
        this.closeComponent();
      } else {
        this.alertService.error('Something went wrong');
      }
      this.closeComponent();
    });
  }
  addtipCommand() {
    const model = {
      OrderId: this.orderDetail.orderInfo.orderId,
      Price: (this.orderTipAmout * this.selectedTipValue) / 100,
      Percentage: this.selectedTipValue,
      CreditCardId: this.tipOrderDetail.stripCreditCardId,
      StripeCustomerId: this.customerStripId,
    };
    this.manageOrderService.addOrderTip(model)
    .pipe(takeUntil(this.ngUnsubscribe$))
    .subscribe(() => {
      this.alertService.success('Order tip value has been added successfully');
      this.emitCallOrderList.emit(true);
      this.closeComponent();
    });
  }
  onSelectCreditCard(item: any) {
    if(this.selectedTipValue > 0){
      const model = {
        expMonth: item.expMonth,
        expYear: item.expYear,
        orderDate: this.orderDetail.orderInfo.scheduleDate,
        orderStatus: this.orderDetail.orderInfo.orderStatusId,
      }
      this.manageOrderService.getIsCardExpired(model)
        .pipe(takeUntil(this.ngUnsubscribe$))
        .subscribe({
          next: (res: any) => {
            if (res) {
              this.isCardExpired = res.data;
            }
          }, error: (err: any) => {
            if (err?.message?.message) {
              this.alertService.error(err.message.message);
              
            }
          }
        });
        if(!this.isCardExpired){
          this.selectedcard = item;
        }
    }
    else{
      this.selectedcard = item;
    }
    
  }

  savecard() {
    if (this.addCardForm.invalid) {
      // this.buttonText = "Save";
      this.selectedcard = 'aa';
      return;
    } else {
      const model = {
        cardName: this.addCardForm.controls['cardName'].value,
        cvc: this.addCardForm.controls['cvc'].value,
        // expMonth:
        //   new Date(this.addCardForm.controls['expMonth'].value).getMonth() + 1,
        // expYear: new Date(
        //   this.addCardForm.controls['expYear'].value
        // ).getFullYear(),
        expMonth: this.addCardForm.controls['expMonth'].value,
        expYear: this.addCardForm.controls['expYear'].value,
        number: this.addCardForm.controls['number'].value,
        addressZipCode:this.addCardForm.controls['addressZipCode'].value,
        userId: this.userId,
      };

      const today = new Date();
      const ed = new Date();
      ed.setFullYear(model.expYear, model.expMonth, 0);

      if (ed < today) {
        this.alertService.error('Invalid expiry date');
        this.hasButtonDisabled = false;
        // this.buttonText = "Save";
        return;
      } else {
        this.manageOrderService.addCard(model)
          .pipe(takeUntil(this.ngUnsubscribe$))
          .subscribe({
            next: (result: any) => {
              if (!result?.data?.item2) {
                this.alertService.error(result?.data?.item1);
                this.hasButtonDisabled = false;
                return;
              } else {
                this.hasButtonDisabled = false;
                this.closeObj.hasApiCalled = true;
                this.tipOrderDetail.stripCreditCardId = result?.data?.item3?.id;
                this.customerStripId = result?.data.item3?.customerStripId;
                this.addtipCommand();
                //this.closeComponent();
              }
            },
            error: () => {
              this.alertService.error('Invalid card number');
              this.hasButtonDisabled = false;
              // this.buttonText = "Save";
            },
          });
      }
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

  deleteAddedTip() {
    this.bsModalRef.hide();
    this.ngxSpinnerService.show();
    this.cancelOrderTipEvent();
  }

  // eslint-disable-next-line @typescript-eslint/no-empty-function
  onAddNewCardFormSubmit(): void { }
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

  ngOnDestroy() {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }
}

