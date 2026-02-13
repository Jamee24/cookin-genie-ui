import { Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AddCardFormComponent } from '@cookingenie/add-card-form';
import { selectUserData } from '@cookingenie/data-store';
import { DialogComponent } from '@cookingenie/dialog';
import { ToastrService } from '@cookingenie/toastr';
import { BillingCard, CardsService, ComponentHostDirective } from '@cookingenie/utility';
import { Store, select } from '@ngrx/store';
import { Subject, takeUntil, timer } from 'rxjs';

@Component({
  selector: 'cg-billing',
  templateUrl: './billing.component.html',
  styleUrls: ['./billing.component.scss'],
})
export class BillingComponent implements OnInit, OnDestroy {

  @Input() isEditable = true;
  @Input() isDisabled: string | null = 'disabled';
  @Input() sectionTitle = 'Billing info';
  @Input() paymentMethodTitle = '';
  @Input() isCheckoutFlow = false;
  @Input() orderDate: string | null = '';
  @Input() orderStatus = 0;
  @Input() tipAdded = false;
  @Output() cardSeleted = new EventEmitter<any>();
  @ViewChild(ComponentHostDirective, { static: true }) componentHost!: ComponentHostDirective;
  @ViewChild('DeleteConfirmationModal') DeleteConfirmationModal!: DialogComponent;
  public cardCollection: BillingCard[] = [];
  public showSkeletonLoaderOnInIt = true;
  public selectedCardItem = {} as BillingCard;
  public cardForm!: FormGroup;
  public cardFormData!: FormGroup;
  public userId? = '';
  private ngUnsubscribe$ = new Subject();
  public showCardForm = false;
  public isEditCard = false;
  public newlyAddedCardId = '';
  public isBillingPage = false;
  public isCardExpired = false;

  constructor(
    private fb: FormBuilder,
    private cardService: CardsService,
    private store$: Store,
    private alertService: ToastrService,
    private router: Router,
  ) {
    if (router.url.includes('user/billing')) {
      this.isBillingPage = true
    }
  }

  ngOnInit(): void {
    this.initForm();

    this.store$.pipe(select(selectUserData)).subscribe(res => {
      if (res) {
        this.userId = res.userId;
        this.getcardList();
      }
    });

    // const cardId = 'card_1O4Ro8FTJIBFooRzUbbW5x74';
    // this.cards.forEach((item: any) => {
    //   if (cardId == item.id) {
    //     this.cardForm.patchValue({
    //       selectedCard: item
    //     });
    //   }
    // });
  }

  initForm(): void {
    this.cardForm = this.fb.group({
      selectedCard: ['', Validators.required],
    });
  }

  // getLoggedInUserDetail(): void {
  //   if (this.tokenService.exists()) {
  //     const details = this.tokenService.getLoggedInDetail();
  //     if (details) {
  //       const data = JSON.parse(details);
  //       this.currentUserId = CryptoJS.AES.decrypt(data?.userId, this.encryptKey).toString(CryptoJS.enc.Utf8);
  //     }
  //     this.getcardList();
  //   }
  // }

  getcardList(): void {
    this.cardService.getCreditCardList(this.userId)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result: any) => {
        if (result) {
          this.cardCollection = result.data;
          timer(300).subscribe(() => {
            this.showSkeletonLoaderOnInIt = false;
            if (this.newlyAddedCardId && !this.isBillingPage) {
              const found = this.cardCollection.find(x => x.creditCardId === this.newlyAddedCardId);
              if (found) {
                this.cardForm.patchValue({
                  selectedCard: found
                });
                this.onCardSelection(found);
              }
            } else if (this.isCheckoutFlow && this.cardCollection && this.cardCollection.length === 1) {
              this.cardForm.patchValue({
                selectedCard: this.cardCollection[0]
              });
              this.onCardSelection(this.cardCollection[0]);
            }
          });
        } else {
          timer(500).subscribe(() => {
            this.showSkeletonLoaderOnInIt = false;
          });
        }
      });
  }

  onSubmit() {
    return this.cardForm.value;
  }

  onCardChange(event: any): void {
    if (this.isEditable) {
      this.selectedCardItem = event.value;
      if (event && event.type === 'delete') {
        this.removeCardModal();
      }
      if (event && event.type === 'edit') {
        // this.isEditCard = true;
        this.openCardForm(event.value);
      }
    }
  }

  onCardSelection(card: BillingCard): void {
    // if(this.tipAdded){
    //   const model = {
    //     expMonth: card.expMonth,
    //     expYear: card.expYear,
    //     orderDate: this.orderDate,
    //     orderStatus: this.orderStatus
    //   }
    //   this.cardService.getIsCardExpired(model)
    //     .pipe(takeUntil(this.ngUnsubscribe$))
    //     .subscribe({
    //       next: (res) => {
    //         if (res) {
    //           this.isCardExpired = res.data;
    //         }
    //       }, error: (err) => {
    //         if (err?.message?.message) {
    //           this.alertService.error(err.message.message);
    //         }
    //       }
    //     });
    //   if (!this.isCardExpired && !this.isEditable && card !== this.selectedCardItem) {
    //     this.selectedCardItem = card;
    //     this.cardSeleted.emit(card);
    //   }
    // }
    // else{
    //   if (!this.isEditable && card !== this.selectedCardItem) {
    //     this.selectedCardItem = card;
    //     this.cardSeleted.emit(card);
    //   }
    // }
    if (!this.isEditable && card !== this.selectedCardItem) {
      this.selectedCardItem = card;
      this.cardSeleted.emit(card);
    }
  }

  removeCardModal(): void {
    this.DeleteConfirmationModal.openModal();
  }

  onConfirmDelete(): void {
    const model = {
      CustomerStripId: this.selectedCardItem.customerStripId,
      CardId: this.selectedCardItem.id
    };
    this.cardService.deleteCreditcard(model)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result: any) => {
        // this.alertService.success('Your Card has been deleted successfully!');
        if(!result.data){
          this.alertService.error('You can not delete the card as order tip payment is pending.');
        }
        this.getcardList();
        this.DeleteConfirmationModal.closeModal();
      });
  }

  openCardForm(item: any): void {
    this.isEditCard = item ? true : false;
    this.showCardForm = true;
    this.loadAddCardFormComponent(item);
  }

  loadAddCardFormComponent(card: any): void {
    const { viewContainerRef }: ComponentHostDirective = this.componentHost;
    viewContainerRef.clear();

    const { instance } = viewContainerRef.createComponent(AddCardFormComponent);
    if (this.isEditCard) {
      instance.editCardData = card;
      instance.isEditCard = true;
      instance.formTitle = 'Edit Card';
    }
    instance.emitFormData.subscribe(res => {
      this.cardFormData = res.controls;
      this.addCardData();
    });
    instance.cardVisibledata.subscribe(res => {
      // this.showCardForm = false;
      // this.getcardList();
      // viewContainerRef.clear();
      this.clearCardFormRef();
    })
  }

  clearCardFormRef(): void {
    const { viewContainerRef }: ComponentHostDirective = this.componentHost;
    this.showCardForm = false;
    viewContainerRef.clear();
    timer(300).subscribe(() => this.getcardList());
  }

  addCardData(): void {
    if (this.isEditCard) {
      this.updateCard(this.cardFormData);
    } else {
      this.savecard(this.cardFormData);
    }
  }

  savecard(event: any) {
    const model = {
      cardName: event.name.value,
      cvc: event.cvv.value,
      expMonth: event.expMonth.value,
      expYear: event.expYear.value,
      number: event.cardNumber.value,
      addressZipCode:event.addressZipCode.value,
      userId: this.userId
    };

    this.cardService.addCreditCard(model)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe({
        next: (result) => {
          if (!result.data.item2) {
            this.alertService.error(result.data.item1);
            return;
          }else {
            this.alertService.success('Your Card has been added successfully!');
            this.newlyAddedCardId = result?.data?.item3?.id;
            this.clearCardFormRef();
          }
        }, error: (error: any) => {
          this.alertService.error(error.message.message);
        }
      });
  }

  updateCard(event: any) {
    const model = {
      cardName: event.name.value,
      expMonth: event.expMonth.value,
      expYear: event.expYear.value,
      addressZipCode:event.addressZipCode.value,
      // number: event.value.cardNumber,
      userId: this.userId,
      makeDefault: true,
      CardId: this.selectedCardItem.id
    }
    this.cardService.updateCreditCard(model)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result: any) => {
        if (!result?.data?.item2) {
          this.alertService.error(result?.data?.item1);
          return;
        } else {
          this.alertService.success('Your Card details has been updated successfully!');
          this.newlyAddedCardId = result?.data?.item3?.id;
          this.clearCardFormRef();
        }
      });
  }

  selectNewlyAddedCard(): void {
    if (!this.isDisabled) {
      this.cardForm
    }
  }

  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }
}
