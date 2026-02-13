import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Guid } from 'guid-typescript';
import * as _ from 'lodash-es';
import { takeUntil } from 'rxjs/internal/operators/takeUntil';
import { Subject } from 'rxjs/internal/Subject';
import Swal from 'sweetalert2';
import { ManageOrderService } from '@cookingenie/utility';

@Component({
  selector: 'app-address-modal',
  templateUrl: './address-modal.component.html',
  styleUrls: ['./address-modal.component.scss'],
})
export class AddressModalComponent implements OnInit {
  @Input() data: any = null;
  @Output() emitChanges = new EventEmitter();
  private obj = { isClosed: true, isApiCalled: false };
  public isAddressChange = false;
  public addressCollection = [];
  public isAddNewAddressVisible = false;

  public selectedAddress = null;
  public selectedAddressOrignal = null;
  public isMobileView = false;
  public sliceEndLimit = 100;
  public addressSelectedItem = null;
  private ngUnsubscribe$ = new Subject();

  constructor(private manageOrderService: ManageOrderService) {}

  ngOnInit(): void {
    this.isMobileView = false;
    if (this.isMobileView) {
      this.sliceEndLimit = 2;
    }
  }

  get checkSaveButtonDisabled(): boolean {
    if (this.data && this.selectedAddress) {
      return this.selectedAddress.addressId == this.data.addressId;
    } else {
      return true;
    }
  }

  toggleAddressChange(): void {
    this.isAddressChange = !this.isAddressChange;
    if (this.isAddressChange) {
      this.getUserAddress();
    }
    if (this.isMobileView && this.isAddressChange) {
      document.body.classList.add('overflow-hidden');
    }
    if (this.isMobileView && !this.isAddressChange) {
      this.sliceEndLimit = 2;
      document.body.classList.remove('overflow-hidden');
    }
  }

  getUserAddress(): void {
    this.manageOrderService
      .getUserAddress(this.data.customerId)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        if (res) {
          this.addressCollection = res?.data;
          if (this.data && this.data.addressId != Guid.EMPTY) {
            this.selectedAddress = this.addressCollection.find(
              (x) => x.addressId == this.data.addressId
            );
            this.selectedAddressOrignal = Object.assign(
              this.selectedAddress,
              {}
            );
            if (this.isMobileView) {
              const sortedItems = _.sortBy(this.addressCollection, (item) =>
                item.addressId === this.data.addressId ? 0 : 1
              );
              this.addressCollection = sortedItems;
            }
          }
        }
      });
  }

  updateAddressEvent(): void {
    if (this.selectedAddress) {
      this.data.addressId = this.selectedAddress.addressId;
      this.data.addressInstruction = this.selectedAddress.specialInstruction;
      this.data.customerAddress =
        '<strong>' +
        this.selectedAddress.addressType +
        '</strong> - ' +
        this.selectedAddress.addressLine1 +
        ', ' +
        (this.selectedAddress.addressLine2
          ? this.selectedAddress.addressLine2 + ', '
          : '') +
        this.selectedAddress.city +
        ', ' +
        this.selectedAddress.state +
        ', ' +
        this.selectedAddress.zipCode;
      this.isAddressChange = false;
      this.data.AddressChange = true;
      if (this.isMobileView && !this.isAddressChange) {
        document.body.classList.remove('overflow-hidden');
      }
    }
  }

  toggleNewAddressForm(): void {
    this.isAddNewAddressVisible = !this.isAddNewAddressVisible;
    this.addressSelectedItem = null;
    // }
  }

  validateCoverageAddress(address): void {
    this.manageOrderService
      .validateCoverageArea(this.data.chefId, address.zipCode)
      .subscribe((result) => {
        if (result?.data) {
          this.selectedAddress = address;
        } else {
          Swal.fire({
            allowOutsideClick: false,
            allowEscapeKey: false,
            icon: 'error',
            title: 'Oops...',
            text: 'The selected address is outside the service area for this Genie.. ',
          }).then((result) => {
            if (result) {
              this.selectedAddress = this.selectedAddressOrignal;
            }
          });
        }
      });
  }

  cancelChange(): void {
    // this.emitChanges.emit(this.obj);
  }

  goBackToList(event): void {
    if (event) {
      this.toggleNewAddressForm();
      if (this.isMobileView) {
        this.sliceEndLimit = 2;
      }
    }
  }

  handleNewAddressAdded(event): void {
    if (event && event.addressId != Guid.EMPTY) {
      this.data.addressId = event.addressId;
      this.data.customerAddress = event.fullAddress;
      this.data.addressInstruction = event.addressInstruction;
      this.isAddressChange = false;
      this.isAddNewAddressVisible = false;
      this.addressSelectedItem = null;

      if (this.isMobileView && !this.isAddressChange) {
        this.sliceEndLimit = 2;
        document.body.classList.remove('overflow-hidden');
      }
    }
  }

  loadMoreAddress(): void {
    this.sliceEndLimit = this.sliceEndLimit === 2 ? 100 : 2;

    if (this.sliceEndLimit === 2) {
      if (this.selectedAddress !== null) {
        const sortedItems = _.sortBy(this.addressCollection, (item) =>
          item.addressId === this.selectedAddress.addressId ? 0 : 1
        );
        this.addressCollection = sortedItems;
      }
    }
  }

  editAddress(item): void {
    this.isAddNewAddressVisible = true;
    this.addressSelectedItem = item;
  }

  // ON DESTROY UNSUBSCRIBE THE SUBSCRIPTION
  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }
}
