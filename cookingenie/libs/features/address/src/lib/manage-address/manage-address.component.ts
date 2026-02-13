import { AfterViewInit, Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { takeUntil } from 'rxjs/operators';
import { Subject, timer } from 'rxjs';
import { KitchenImages, Address, CustomerAddressService, EMPTY_GUID, IKitchenAccessoriesInfo, TokenService } from '@cookingenie/utility';
import { AddAddressFormComponent } from '@cookingenie/add-address-form';
import { ToastrService } from '@cookingenie/toastr';
import { AddKitchenAccessoriesComponent } from '../add-kitchen-accessories/add-kitchen-accessories.component';

@Component({
  selector: 'cg-manage-address',
  templateUrl: './manage-address.component.html',
  styleUrls: ['./manage-address.component.scss'],
})
export class ManageAddressComponent implements OnInit, AfterViewInit {
  @ViewChild('addAddressFormRef') addAddressFormRef!: AddAddressFormComponent;
  @ViewChild('kitchenAccessoriesRef') kitchenAccessoriesRef!: AddKitchenAccessoriesComponent;

  public addressId = EMPTY_GUID;
  public activeStep = 1;
  public isUpdateAddress = false;
  public hasDisabledNavs = true;
  public addressList: Address[] = [];
  public isCheckout = false;
  public currentUserId = EMPTY_GUID;
  public addressData = null;
  public KitchenFileModel: any[] = [];
  public KitchenAccessModel: any;
  public kitchenAccessories: any;
  public kitchenImages: any[] = [];
  public addressFormData: any;
  public add = false;
  public AddressModel: any;
  public hasUpdate = false;
  public isDisabled = false;
  public kitchenAdditionalInfoModel: IKitchenAccessoriesInfo[] = [];
  private ngUnsubscribe$ = new Subject();

  constructor(
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private addressService: CustomerAddressService,
    private tokenService: TokenService,
    private alertService: ToastrService
  ) {
    this.router.events.subscribe((event: any) => {
      if (event.routerEvent?.url.includes('update')) {
        this.isUpdateAddress = true;
      } else {
        this.isUpdateAddress = false;
      }
    });

    this.activatedRoute.params.pipe(takeUntil(this.ngUnsubscribe$)).subscribe((params: any) => {
      if (params && params['addressId']) {
        this.hasDisabledNavs = false;
        this.addressId = params['addressId'];
        this.hasUpdate = true;
        this.getAddress();
        // this.currentUserId = params['addressId'];
      }
    });
  }

  ngOnInit(): void {
    this.getLoggedInUserDetail();
    this.getAddressList();
  }

  ngAfterViewInit(): void {
    const step = this.activatedRoute.snapshot.queryParams['step'];
    if (step) {
      setTimeout(() => {
        this.goToStep(Number(step));
      }, 200);
    }
  }

  getAddress(): void {
    this.addressService.GetCustomerAddressByAddressId(this.addressId)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res: any) => {
        if (res) {
          this.addressData = res.data;
          if (this.addAddressFormRef.addressForm) {
            this.patchAddressForm(this.addressData);
          }
          if (res.data?.kitchenAccessories) {
            this.KitchenAccessModel = res.data?.kitchenAccessories?.split(',');
            this.kitchenAccessories = res.data?.kitchenAccessories;
          }
          if (res.data?.userKitchenInformation) {
            this.kitchenAdditionalInfoModel = res.data?.userKitchenInformation;
          }
          res.data?.kitchenImage.forEach((image: KitchenImages) => {
            image.progress = 100;
            image.isUploading = false;
          })
          this.kitchenImages = res.data?.kitchenImage;
        }
      })
  }

  onBackButton(): void {
    this.router.navigate(['/user/address']);
  }

  patchAddressForm(selected: any): void {
    this.addAddressFormRef.addressForm.patchValue({
      addressId: selected.addressId,
      addressLine1: selected.addressLine1,
      addressLine2: selected.addressLine2,
      stateId: selected.stateId,
      cityId: selected.cityId,
      addressType: selected.addressTypeId,
      zipId: selected.zipId,
      isDefault: selected.isDefault,
      countryId: selected.countryId,
      stateName: selected.state ? selected.state : selected.stateName,
      stateShortName: selected.stateCode ? selected.stateCode : selected.stateShortName,
      cityName: selected.city ? selected.city : selected.cityName,
      zipCode: selected.zipCode,
      specialInstruction: selected.specialInstruction,
      latitude: selected.latitude,
      longitude: selected.longitude
    });
    this.addAddressFormRef.saveAddress.forEach((address) => {
      if (address.value === this.addAddressFormRef.addressForm.value.addressType) {
        address.selected = true;
      } else {
        address.selected = false;
      }
    });

    setTimeout(() => {
      this.addressFormData = this.addAddressFormRef.addressForm.value;
    }, 1000);
  }

  getAddressList(): void {
    this.addressService.GetCustomerAddress()
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res: any) => {
        if (res) {
          this.addressList = res.data;
        } else {
          this.addressList = [];
        }
      })
  }

  getLoggedInUserDetail(): void {
    if (this.tokenService.exists()) {
      const details = this.tokenService.getLoggedInDetail();
      if (details) {
        const data = JSON.parse(details);
        this.currentUserId = data?.userId;
      }
    }
  }

  addAddressDetail(event: any): void {
    if (event && event !== EMPTY_GUID) {
      this.addressId = event;
      this.isDisabled = false;
      this.getAddress();
    }
  }

  addKitchenImages(event: any): void {
    this.KitchenFileModel.push(event);
  }

  addKitchenAccessories(event: any): void {
    this.KitchenAccessModel = event;
  }

  deleteKitchenImage(event: any): void {
    const index = this.KitchenFileModel.findIndex(item => item.name === event.item.name);
    this.KitchenFileModel.splice(index, 1);
  }

  saveAddress(): void {
    const address = this.addressFormData;
    this.AddressModel = {
      addressId: address.addressId,
      addressLine1: address.addressLine1,
      addressLine2: address.addressLine2,
      stateId: address.stateId,
      cityId: address.cityId,
      addressType: address.addressType,
      zipId: address.zipId,
      isDefault: address.isDefault,
      countryId: address.countryId,
      stateName: address.stateName,
      stateShortName: address.stateShortName,
      cityName: address.cityName,
      zipCode: address.zipCode,
      specialInstruction: address.specialInstruction,
      latitude: address.latitude,
      longitude: address.longitude
    }

    this.add = true;

    const model = {
      userId: this.currentUserId,
      kitchenAccessories: this.KitchenAccessModel?.toString(),
      fileModel: this.KitchenFileModel,
      addressModel: this.AddressModel,
      kitchenAccessoriesRequestModel: this.kitchenAdditionalInfoModel
    }
    if (!this.isUpdateAddress) {
      this.addressList?.forEach((x: any) => {
        if (
          x.addressLine1?.toLowerCase().trim() === this.AddressModel.addressLine1?.toLowerCase().trim() &&
          x.addressLine2?.toLowerCase().trim() === this.AddressModel.addressLine2?.toLowerCase().trim() &&
          x.state?.toLowerCase().trim() === this.AddressModel.stateName?.toLowerCase().trim() &&
          x.city?.toLowerCase().trim() === this.AddressModel.cityName?.toLowerCase().trim() &&
          x.zipCode === this.AddressModel.zipCode &&
          x.specialInstruction?.toLowerCase().trim() === this.AddressModel.specialInstruction?.toLowerCase().trim()
        ) {
          this.alertService.error('The Address has been already Exists!');
          this.add = false;
          return;
        } else {
          this.add = true;
        }
      });
    }

    if (this.add) {
      this.addressService.AddCustomerAddress(model)
        .subscribe((res: any) => {
          if (res?.data) {
            this.isDisabled = false;
            if (!this.isUpdateAddress) {
              this.alertService.success('The Address and kitchen details have been added successfully!');
            }
            else {
              this.alertService.success('The Address and kitchen details have been updated successfully!');
            }
          }
          if (this.activeStep === 3) {
            this.router.navigate(['/user/address'])
          }
        })
    }
  }

  goToStep(type: number): void {
    if ((type == 2 || type == 3) && this.addAddressFormRef) {
      this.addressFormData = this.addAddressFormRef.addressForm.value;
    }
    this.activeStep = type;
  }

  onSubmit(): void {
    this.isDisabled = true;

    if (this.activeStep === 1) {
      if (this.addAddressFormRef.addressForm.invalid) {
        if (!this.addAddressFormRef.isSearchedAddress) {
          this.alertService.error('Please enter address!');
        }
        this.addAddressFormRef.addressForm.markAllAsTouched();
        this.hasDisabledNavs = true;
        this.isDisabled = false;
      } else {
        this.addAddressFormRef.onSubmit();
        timer(3000).subscribe(() => this.isDisabled = false);
      }
    } else if (this.activeStep === 2) {
      this.kitchenAdditionalInfoModel = this.kitchenAccessoriesRef.handleSubmit();
      if (this.checkKitchenOtherInfoInvalid()) {
        this.alertService.error('Please enter other description');
        this.isDisabled = false;
        this.kitchenAccessoriesRef.hasOtherDescriptionError = true;
      } else {
        this.kitchenAccessoriesRef.hasOtherDescriptionError = false;
        this.saveAddress();
      }
    } else {
      this.saveAddress();
    }
  }

  onSuccess(event: boolean): void {
    if (event) {
      this.hasDisabledNavs = false;
      if (this.activeStep !== 3) {
        this.activeStep = this.activeStep + 1;
      }
    }
  }

  checkKitchenOtherInfoInvalid(): boolean {
    let result = false;
    const pIdx = this.kitchenAdditionalInfoModel.findIndex(x => x.name === 'Other Kitchen Equipment');
    if (pIdx > -1) {
      const idx = this.kitchenAdditionalInfoModel[pIdx].options.findIndex(y => y.value === 'Other');
      if (idx > -1) {
        if (this.kitchenAdditionalInfoModel[pIdx].options[idx].isSelected && this.kitchenAdditionalInfoModel[pIdx].options[idx].otherDescription) {
          result = false;
        } else {
          result = true;
          this.kitchenAdditionalInfoModel[pIdx].options.splice(idx);
        }
      }
    }
    return result
  }

}
