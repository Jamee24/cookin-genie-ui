import { AfterViewInit, Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable, Subscription, finalize, forkJoin, of, switchMap } from 'rxjs';
import { Store } from '@ngrx/store';
import { getCart, selectCart } from '@cookingenie/data-store';
import { DietaryComponent } from '@cookingenie/dietary';
import { ServiceStyleFormComponent } from '@cookingenie/forms';
import { SteperBaseComponent, SteperService } from '@cookingenie/steper';
import { Cart, CartService, IDietary, IServiceStyle } from '@cookingenie/utility';
import { UiDialogModule } from '@cookingenie/dialog';
import { ButtonModule } from '@cookingenie/button';
import { SpinnerService } from '@cookingenie/ui/spinner';
import { ToastrService } from '@cookingenie/toastr';

@Component({
  selector: 'cg-step-2',
  standalone: true,
  imports: [CommonModule, ServiceStyleFormComponent, DietaryComponent, UiDialogModule, ButtonModule],
  templateUrl: './step-2.component.html',
})
export class Step2Component
  extends SteperBaseComponent
  implements OnInit, AfterViewInit, OnDestroy {

  @ViewChild('serviceStyleElementRef') serviceStyleEl!: ServiceStyleFormComponent;
  @ViewChild('dietaryFormComponentRef') dietaryEl!: DietaryComponent;
  genieId!: string;
  serviceStyleId!: string;
  serviceStylePortion!: number;
  dietaryCollection: IDietary[] = [];
  selectedServiceStyle: IServiceStyle | null = null;
  cart: Cart | null = null;
  public isServiceStyleVisible = true;
  sub$ = new Subscription();
  showDietaryDialog = false;

  constructor(
    private wizardService: SteperService,
    private cartService: CartService,
    private store: Store,
    private spinnerService: SpinnerService,
    private toasterService: ToastrService
  ) {
    const stepData = wizardService.getSteps();
    if (stepData.length > 1) {
      stepData[stepData.length-1].data = null
    }
    super(2, stepData, false);
  }

  ngOnInit(): void {
      this.sub$.add(
        this.store.select(selectCart)
          .subscribe({
            next: (cart: Cart | null) => {
              if (cart) {
                const needsUpdate = this.cart?.id !== cart.id;
                this.cart = cart;
                this.genieId = cart.genieId;
                this.serviceStyleId = cart.serviceStyleId;
                this.serviceStylePortion = cart.servicePortion;
                this.selectedServiceStyle = {
                  id: cart.serviceStyleId,
                  servicePrice: cart.servicePrice,
                  serviceType: cart.serviceType,
                  servicePortion: cart.servicePortion,
                  sequenceNo: 0
                };
                this.isServiceStyleVisible = this.cart?.mealPrepCollection.length > 0 ? false : true;

                if (needsUpdate) {
                  this.dietaryCollection = cart.cartDietaryCollection;
                }
              }
            },
          })
      );

    this.sub$.add(
      this.wizardService.nextClickStream.subscribe({
        next: () => {
          this.saveStep2();
        },
      })
    );

    this.sub$.add(
      this.wizardService.prevClickStream.subscribe({
        next: () => {
          this.wizardService.goPrev();
        }
      })
    );
  }

  ngAfterViewInit(): void {
    if (this.serviceStyleEl) {
      this.serviceStyleEl.serviceStyleForm.valueChanges
        .pipe(
          switchMap((form) => {
            const serviceStyle = form.serviceStyle as IServiceStyle;
            if (
              !this.cart ||
              (
                this.selectedServiceStyle?.id === serviceStyle?.id &&
                this.selectedServiceStyle.servicePortion === serviceStyle?.servicePortion
              )
            ) {
              return of(null);
            }
            this.selectedServiceStyle = serviceStyle;
            if (this.selectedServiceStyle) {
              this.spinnerService.showSpinner();
              return this.cartService.updateCartServiceStyle(
                this.cart.id,
                this.selectedServiceStyle.id,
                this.selectedServiceStyle.servicePortion,
                this.selectedServiceStyle.servicePrice
              ).pipe(finalize(() => this.spinnerService.hideSpinner()));
            } else {
              this.toasterService.error("Please select Service Style.");
              return of(null);
            }
          })
        ).subscribe({
          next: (isServiceStyleUpdated) => {
            if (isServiceStyleUpdated) {
              this.store.dispatch(getCart({ cartId: this.cart?.id }));
            }
          },
        });
    }
  }


  ngOnDestroy(): void {
    this.sub$.unsubscribe();
  }

  saveStep2(): void {
    if (!this.selectedServiceStyle) {
      this.toasterService.error("Please select Service Style.");
      return;
    }
    const otherDietary = this.dietaryEl.dietaryForm.value.dietaries.find((collection: any) => collection.name === 'other');
    if (otherDietary?.isSelected && !otherDietary?.otherDescription) {
      this.setDietaryDialog(true);
      return;
    }
    if (this.cart) {
      this.spinnerService.showSpinner();
      this.cartService.updateCartDietaryChoices(
        this.cart.id,
        this.dietaryEl.dietaryForm.value.dietaries
      ).pipe(finalize(() => this.spinnerService.hideSpinner()))
        .subscribe({
          next: isDietaryUpdated => {
            if (isDietaryUpdated) {
              // this.wizardService.setSharedState(null);
              this.store.dispatch(getCart({ cartId: this.cart?.id }));
              this.wizardService.goNext();
            }
          }
        });
    }
  }

  setDietaryDialog(val: boolean): void {
    this.showDietaryDialog = val;
  }
}
