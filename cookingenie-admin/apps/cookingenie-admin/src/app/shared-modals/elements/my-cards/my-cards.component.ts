import {
  Component,
  Input,
  OnInit,
  OnDestroy,
  Output,
  EventEmitter,
  OnChanges,
  SimpleChanges,
  ChangeDetectorRef,
} from '@angular/core';
import { Subject } from 'rxjs/internal/Subject';
import { takeUntil } from 'rxjs/internal/operators/takeUntil';
import { ActivatedRoute } from '@angular/router';
import {
  FormGroup,
  Validators,
  FormBuilder,
} from '@angular/forms';
import * as moment from 'moment';
import Swal from 'sweetalert2';
import { ManageOrderService } from '@cookingenie/utility';
import { Guid } from 'guid-typescript';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-my-cards',
  templateUrl: './my-cards.component.html',
  styleUrls: ['./my-cards.component.scss'],
})
export class MyCardsComponent implements OnInit, OnChanges, OnDestroy {
  nPass = false;
  @Input() orderDetail: any;
  @Input() customerId: any;
  @Input() _couponRedeemAmount: number = 0;
  @Input() _giftRedeemAmount: number = 0;
  @Input() _cgWalletRedeemAmount: number = 0;
  @Input() submitAddNewCardForm: boolean;
  @Input() newCardFormSubmit: boolean;
  @Input() tipAdded: boolean;
  @Input() serviceFee=0;
  @Output() emitCardChange = new EventEmitter();
  @Output() emitChangeButtonStatus = new EventEmitter();
  @Output() emitProceedToPay = new EventEmitter();
  @Output() emitGoBack = new EventEmitter();
  public isMobileView = false;
  public cardCollection = [];
  public addCardForm: FormGroup;
  public months = [];
  public years = [];
  public hasAddNewCardFormVisible = false;
  public submitted = false;
  public isCardExpired = true;
  private obj = {
    list: [],
    cardItem: null,
    isAddNewCard: false,
    isProceedToPay: false,
  };
  private ngUnsubscribe$ = new Subject();

  constructor(
    private activatedRoute: ActivatedRoute,
    private fb: FormBuilder,
    private userprofileMicroService: ManageOrderService,
    private alertService: ToastrService,
    private cdr: ChangeDetectorRef
  ) {
    const paramCustomerId: string =
      this.activatedRoute.snapshot.queryParamMap.get('cusId');
    if (paramCustomerId) {
      this.customerId = paramCustomerId;
    }
  }

  ngOnInit(): void {
    this.isMobileView = false;
    if (this.customerId) {
      this.getCardList();
    }
    this.initAddCardForm();
    this.getyears();
    this.getMonths();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes) {
      if (this.newCardFormSubmit && this.hasAddNewCardFormVisible) {
        this.addNewCardFormSubmit();
      }
    }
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

  get DishesPriceTotal(): number {
    if (this.orderDetail) {
      if (this.orderDetail.itemList && this.orderDetail.itemList.length > 0) {
        return Number(
          this.orderDetail.itemList.reduce(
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

  getCardList() {
    this.userprofileMicroService
      .getCards(this.customerId)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        if (result) {
          this.cardCollection = result?.data;
          this.obj.list = this.cardCollection;
          this.emitCardChange.emit(this.obj);
          // this.dynamicSelectedCardForm.patchValue({
          //   selectedCard: this.card[0]
          // });
        } else {
          this.cardCollection = [];
          this.obj.list = [];
          this.emitCardChange.emit(this.obj);
        }
        if (this.cardCollection.length == 0) {
          this.hasAddNewCardFormVisible = true;
          // this.getyears();
          // this.getMonths();
        }
      });
  }

  removeSpaceFromCardName(str) {
    let s = str.replace(/\s/g, '').toLowerCase();
    return `./assets/images/icons/cards/${s}.svg`;
  }

  pad(n) {
    return n < 10 ? '0' + n : n;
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
  }

  getyears(): void {
    this.years = [];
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
  }

  toggleAddNewCardForm(): void {
    this.hasAddNewCardFormVisible = !this.hasAddNewCardFormVisible;
    if (this.hasAddNewCardFormVisible) {
      this.obj.isAddNewCard = true;
      this.emitCardChange.emit(this.obj);
    }
    if (!this.hasAddNewCardFormVisible) {
      this.obj.isAddNewCard = false;
      this.emitCardChange.emit(this.obj);
    }
  }

  selecteCard(item): void {
    if(this.tipAdded){
      const model = {
        expMonth: item.expMonth,
        expYear: item.expYear,
        orderDate: this.orderDetail.scheduleDate,
        orderStatus: this.orderDetail.orderStatusId
      }
      this.userprofileMicroService.getIsCardExpired(model)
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
          this.obj.cardItem = item;
          this.emitCardChange.emit(this.obj);
        }
    }
    else{
      this.obj.cardItem = item;
      this.emitCardChange.emit(this.obj);
    }
    
  }

  addNewCardFormSubmit(): void {
    if (this.addCardForm.invalid) {
      //this.spinner.hide();
      this.addCardForm.markAllAsTouched();
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: 'Please provide card details',
        allowOutsideClick: false,
        allowEscapeKey: false,
      }).then((result) => {
        if (result.value) {
          this.emitChangeButtonStatus.emit(true);
        }
      });
      return;
    } else {
      this.addCardForm.patchValue({
        userId: this.customerId,
      });
      this.userprofileMicroService
        .addCard(this.addCardForm.value)
        .pipe(takeUntil(this.ngUnsubscribe$))
        .subscribe((result) => {
          if (result) {
            if (!result?.data?.item2) {
              //      this.spinner.hide();
              Swal.fire({
                icon: 'error',
                title: 'Oops...',
                text: result?.data?.item1,
                allowOutsideClick: false,
                allowEscapeKey: false,
              }).then((res) => {
                if (res.value) {
                  //        this.spinner.hide();
                  this.emitChangeButtonStatus.emit(true);
                }
              });
            } else {
              if (result?.data?.item3) {
                setTimeout(() => {
                  this.addCardForm.reset();
                  this.obj.cardItem = result?.data?.item3;
                  this.obj.isProceedToPay = true;
                  // this.goBack();
                  this.emitCardChange.emit(this.obj);
                  this.emitProceedToPay.emit(true);
                }, 1000);
              }
            }
          }
        });
    }
  }

  goBack(): void {
    this.emitGoBack.emit(true);
  }

  // ON DESTROY UNSUBSCRIBE THE SUBSCRIPTION
  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }
}
