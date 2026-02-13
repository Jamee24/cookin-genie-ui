import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SteperService, SteperBaseComponent } from '@cookingenie/steper';
import { FormControl, Validators } from '@angular/forms';
import { ManageAddressComponent } from '@cookingenie/manage-address';
import { Address, ApiResponse, Cart, CartService, ChefsService, CustomerAddressService, EMPTY_GUID, getFormattedAddress } from '@cookingenie/utility';
import { Subscription, finalize, timer } from 'rxjs';
import { Store } from '@ngrx/store';
import { getCart, selectCart } from '@cookingenie/data-store';
import { UiDialogModule } from '@cookingenie/dialog';
import { ButtonModule } from '@cookingenie/button';
import { ToastrService } from '@cookingenie/toastr';
import { SpinnerService } from '@cookingenie/ui/spinner';

@Component({
  selector: 'cg-step1',
  standalone: true,
  imports: [CommonModule, ManageAddressComponent, UiDialogModule, ButtonModule],
  templateUrl: './step1.component.html',
})
export class Step1Component
  extends SteperBaseComponent
  implements OnInit, OnDestroy {
  @ViewChild('manageAddress') manageAddressEl!: ManageAddressComponent;

  cart: Cart | null = null;
  addressId = '';
  showAddressDialog = false;
  public isNewAddressAdded = false;
  private sub$ = new Subscription();

  constructor(
    private wizardService: SteperService,
    private cartService: CartService,
    private store: Store,
    private chefService: ChefsService,
    private toasterService: ToastrService,
    private spinnerService: SpinnerService,
    private addressService: CustomerAddressService,
  ) {
    const formcontrols = {
      addressId: new FormControl('', [Validators.required]),
    };
    super(1, wizardService.getSteps(), true, formcontrols);
  }

  ngOnInit(): void {
    this.sub$.add(
      this.wizardService.nextClickStream.subscribe({
        next: () => {
          this.canGoNext();
        },
      })
    );

    this.sub$.add(
      this.wizardService.prevClickStream.subscribe({
        next: () => {
          this.wizardService.goPrev();
        },
      })
    );

    this.sub$.add(
      this.store.select(selectCart).subscribe({
        next: (cart) => {
          if (cart) {
            this.cart = cart;
            this.addressId = cart.addressId;
          }
        },
      })
    );
  }

  ngOnDestroy(): void {
    this.sub$.unsubscribe();
  }

  onAddressSelection(address: Address): void {
    if (address) {
      const oldAddressId = this.addressId;
      if (!this.cart) {
        return;
      }

      const cartId = this.cart.id;
      const genieId = this.cart.genieId;

      if (!address.zipCode) {
        return;
      }

      if (this.addressId !== address.addressId && cartId) {
        // this.addressId = address.addressId;
        this.spinnerService.showSpinner();
        this.wizardService.setStepperNextButtonDisabled(true);

        this.chefService.checkGenieCoverageArea(genieId, address.zipCode)
          .pipe(finalize(() => this.spinnerService.hideSpinner()))
          .subscribe({
            next: (res: ApiResponse<boolean>) => {
              if (res && res.data) {
                this.addressId = address.addressId;
                this.updateAddress(
                  cartId,
                  address.addressId,
                  getFormattedAddress(address),
                  address.specialInstruction || '',
                  address.addressType
                );
              } else {
                this.addressId = '';
                setTimeout(() => {
                  this.toasterService.error(`The selected address is outside the service area for this Genie.`)
                  this.addressId = oldAddressId;
                  const addressFound = this.manageAddressEl.addressList.find(ad => ad.addressId === this.addressId)
                  this.manageAddressEl.addressSelectionForm.controls['address'].setValue(addressFound);
                  this.wizardService.setStepperNextButtonDisabled(false);
                }, 100);
              }
            },
          });
      }
    }
  }

  setAddressDialog(val: boolean): void {
    this.showAddressDialog = val;
  }

  private canGoNext(): void {
    if (this.manageAddressEl && this.manageAddressEl.isAddresFormVisible) {
      this.addressService.setSubmitTrigger(true);
      this.isNewAddressAdded = true;
      return;
    } else if (!this.addressId || this.addressId === EMPTY_GUID) {
      this.setAddressDialog(true);
      return;
    }
    this.wizardService.goNext();
  }

  private updateAddress(
    cartId: string,
    addressId: string,
    address: string,
    instruction: string,
    addressType: string
  ): void {
    this.sub$.add(
      this.cartService
        .updateCartAddress(cartId, addressId, address, instruction, addressType)
        .subscribe({
          next: (cartId) => {
            if (cartId) {
              this.store.dispatch(getCart({ cartId }));
            }
            timer(500).subscribe(() => {
              this.wizardService.setStepperNextButtonDisabled(false)
              if (this.isNewAddressAdded) {
                this.canGoNext();
              }
            });
          },
        })
    );
  }
}
