import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { selectUserData } from '@cookingenie/data-store';
import { DialogComponent } from '@cookingenie/dialog';
import { ToastrService } from '@cookingenie/toastr';
import { Address, CustomerAddressService } from '@cookingenie/utility';
import { Store, select } from '@ngrx/store';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'cg-address',
  templateUrl: './address.component.html',
  styleUrls: ['./address.component.scss'],
})
export class AddressComponent implements OnInit, OnDestroy {

  @ViewChild('DeleteConfirmationModal') DeleteConfirmationModal!: DialogComponent;
  public userId?= '';
  public addressList: Address[] = [];
  public showSkeletonLoaderOnInIt = true;
  public removeAddress!: Address;
  private ngUnsubscribe$ = new Subject();

  constructor(
    private store$: Store,
    private router: Router,
    private addressService: CustomerAddressService,
    private alertService: ToastrService,
  ) { }

  ngOnInit(): void {
    this.store$.pipe(select(selectUserData)).subscribe(res => {
      if (res) {
        this.userId = res.userId;
        this.getAddress();
      }
    });
  }

  getAddress(): void {
    this.addressService.GetCustomerAddress()
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res: any) => {
        if (res && res.data) {
          this.addressList = res.data;
          setTimeout(() => {
            this.showSkeletonLoaderOnInIt = false;
          }, 500);
        } else {
          this.addressList = [];
          setTimeout(() => {
            this.showSkeletonLoaderOnInIt = false;
          }, 500);
        }
      })
  }

  onChangeAddress(event: any): void {
    if (event && event.type === 'edit') {
      this.onUpdateAddress(event.value);
    }
    if (event && event.type === 'delete') {
      this.removeAddress = event.value;
      this.removeAddressModal();
    }
  }

  removeAddressModal(): void {
    this.DeleteConfirmationModal.openModal();
  }

  onConfirmDelete(): void {
    const model = {
      addressId: this.removeAddress.addressId
    }
    this.addressService.removeAddress(model)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe(res => {
        this.alertService.success('The Address has been deleted successfully!');
        const index = this.addressList.indexOf(this.removeAddress);
        if (index !== -1) {
          this.addressList.splice(index, 1);
        }
        this.getAddress();
        this.DeleteConfirmationModal.closeModal();
      })
  }

  onAddAddress(): void {
    this.router.navigate(['/user/address/add']);
  }

  onUpdateAddress(item: Address): void {
    // this.router.navigate(['/user/address/update/kitchen-accessories']);
    this.router.navigate(['/user/address/update/', item.addressId]);
  }

  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }

}
