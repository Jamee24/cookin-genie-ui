import { ChangeDetectorRef, Component, EventEmitter, Input, OnChanges, OnDestroy, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AddressCardComponent } from '@cookingenie/card';
import { Store, select } from '@ngrx/store';
import { Address, CustomerAddressService, EMPTY_GUID, FadeInAnimation } from '@cookingenie/utility';
import { Router } from '@angular/router';
import { selectUserData } from '@cookingenie/data-store';
import { Subject, takeUntil } from 'rxjs';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonModule } from '@cookingenie/button';
import { IconsComponent } from '@cookingenie/icons';
import { AddAddressFormComponent } from '@cookingenie/add-address-form';
import { SkeletonLoaderComponent } from '@cookingenie/skeleton-loader';

@Component({
  selector: 'cg-manage-address',
  standalone: true,
  imports: [CommonModule, AddressCardComponent, ButtonModule, IconsComponent, AddAddressFormComponent, ReactiveFormsModule, SkeletonLoaderComponent],
  templateUrl: './manage-address.component.html',
  styleUrls: ['./manage-address.component.scss'],
  animations: [FadeInAnimation]
})
export class ManageAddressComponent implements OnChanges, OnInit, OnDestroy {

  @Input() title = 'Select Address';
  @Input() hasCardType = true;
  @Input() selectedAddressId!: string;
  @Input() orderAddressId = EMPTY_GUID;
  @Output() emitSelectedAddress = new EventEmitter();
  public userId = '';
  public addressList: Address[] = [];
  public showSkeletonLoaderOnInIt = true;
  public addressSelectionForm!: FormGroup;
  public isAddresFormVisible = false;
  private ngUnsubscribe$ = new Subject();

  constructor(
    private store$: Store,
    private router: Router,
    private fb: FormBuilder,
    private addressService: CustomerAddressService,
    private cdr: ChangeDetectorRef,
  ) { }

  ngOnInit(): void {
    this.initForm();
    this.store$.pipe(select(selectUserData)).subscribe(res => {
      if (res) {
        this.userId = res.userId;
        this.getAddress();
      }
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes && this.selectedAddressId) {
      this.moveMatchingToFirstPlace(this.addressList, this.selectedAddressId);
    }
  }

  initForm(): void {
    this.addressSelectionForm = this.fb.group({
      address: ['', Validators.required],
    });
  }

  getAddress(): void {
    this.addressService.GetUserAddressById(this.userId)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res: any) => {
        if (res && res.data) {
          this.addressList = res.data;
          if (this.selectedAddressId) {
            const addressFound = this.addressList.find(it => it.addressId === this.selectedAddressId);
            if (addressFound) {
              const obj = {
                value: addressFound,
              }
              this.emitSelectedAddress.emit(obj);
              this.addressSelectionForm.controls['address'].setValue(addressFound);
              this.moveMatchingToFirstPlace(this.addressList, this.selectedAddressId);
            }
          }
          setTimeout(() => {
            this.showSkeletonLoaderOnInIt = false;
            this.cdr.detectChanges();
          }, 500);
        } else {
          this.addressList = [];
          setTimeout(() => {
            this.showSkeletonLoaderOnInIt = false;
            this.isAddresFormVisible = true;
            this.cdr.detectChanges();
          }, 500);
        }
      });
  }

  moveMatchingToFirstPlace(arr: Address[], id: string): void {
    const index = arr.findIndex(x => x.addressId === id);
    if (index > 0) {
      const [matchingItem] = arr.splice(index, 1);
      arr.unshift(matchingItem);
    }
    this.addressList = [...arr];
  }

  openAddNewCardForm(): void {
    this.isAddresFormVisible = !this.isAddresFormVisible;
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth'
    });
  }

  closeAddAddress(event: any): void {
    this.isAddresFormVisible = !this.isAddresFormVisible;
  }

  onAddressSelectionFormSubmit() {
    return this.addressSelectionForm;
  }

  onChangeAddress(address: any): void {
    this.emitSelectedAddress.emit(address);
  }

  getAddressFormData(event: string): void {
    if (event) {
      this.isAddresFormVisible = false;
      this.selectedAddressId = event;
      window.scroll({
        top: 0,
        left: 0,
        behavior: 'smooth'
      });
      this.getAddress();
    }
  }

  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }

}
