/* eslint-disable @typescript-eslint/no-explicit-any */
import { AfterViewInit, ChangeDetectorRef, Component, ElementRef, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconsComponent } from '@cookingenie/icons';
import { ToggleTagComponent } from '@cookingenie/tag';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonModule } from '@cookingenie/button';
import { Address, CustomerAddressService, EMPTY_GUID, GoogleSearchModel, IKitchenAccessoriesInfo } from '@cookingenie/utility';
import { SearchInputComponent } from '@cookingenie/forms';
import { ToastrService } from '@cookingenie/toastr';
import { Subject, takeUntil } from 'rxjs';
declare let google: any;

@Component({
  selector: 'cg-add-address-form',
  standalone: true,
  imports: [
    CommonModule,
    IconsComponent,
    ToggleTagComponent,
    ReactiveFormsModule,
    ButtonModule,
    SearchInputComponent,
  ],
  templateUrl: './add-address-form.component.html',
  styleUrls: ['./add-address-form.component.scss'],
})
export class AddAddressFormComponent implements OnInit, AfterViewInit, OnDestroy {

  @Input() saveButtonVisible = true;
  @Input() focusedInput = 0;
  @Input() addressList: Address[] = [];
  @Input() isCheckout = false;
  @Input() isUpdateAddress = false;
  @Input() currentUserId = '';
  @Input() addressData = null;
  @Input() KitchenFileModel: any[] = [];
  @Input() kitchenAdditionalInfoModel: IKitchenAccessoriesInfo[] = [];
  @Input() KitchenAccessModel: any;
  @ViewChild('addressInputRef') addressInputRef!: ElementRef;
  @Output() emitOnDisableNextButtonEvent = new EventEmitter();
  @Output() emitOnAddressEnterEvent = new EventEmitter();
  @Output() visibleAdrressEmit = new EventEmitter();
  @Output() emitSaveAddressEvent = new EventEmitter();
  @Output() emitCancelAddAddress = new EventEmitter();
  @Output() emitOnSuccess = new EventEmitter();

  public addressForm!: FormGroup;
  public addressType = 'geocode';
  public saveAddressControl!: string;
  public AddressModel: any;
  public kitchenAccessories: any;
  public kitchenImages: any;
  public isAddressFormVisible = false;
  public saveAddress = [
    { label: 'Home', value: 4, selected: true, icon: 'home-outline', selectedIcon: 'home-filled' },
    { label: 'Office', value: 5, selected: false, icon: 'building-office', selectedIcon: 'building-office-filled' },
    { label: 'Rental', value: 15, selected: false, icon: 'rental-outline', selectedIcon: 'rental-filled' },
    { label: 'Friends & Family', value: 16, selected: false, icon: 'friends-family-outline', selectedIcon: 'friends-family-filled' },
    { label: 'Other', value: 6, selected: false, icon: 'other-location-outline', selectedIcon: 'other-location-filled' },
  ];
  public add = false;
  public isDisabled = false;
  private ngUnsubscribe$ = new Subject();
  public isSearchedAddress = false;

  constructor(
    private fb: FormBuilder,
    private addressService: CustomerAddressService,
    private alertService: ToastrService,
    private cdRef: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.initForm();
    if (this.addressData != '' && this.addressData != undefined) {
      this.editAddress(this.addressData);
    }
    this.addressService.getSubmitTriggered().pipe(takeUntil(this.ngUnsubscribe$)).subscribe(res => {
      if (res) {
        this.onSubmit();
      }
    })
  }

  initForm() {

    this.addressForm = this.fb.group({
      addressId: [EMPTY_GUID],
      addressLine1: ['', [Validators.required, Validators.minLength(5)]],
      addressLine2: [''],
      stateId: [null],
      cityId: [null],
      addressType: [4],
      zipId: [null],
      countryId: [1],
      isDefault: [false],
      stateName: ['', [Validators.required]],
      stateShortName: [],
      cityName: ['', [Validators.required]],
      zipCode: ['', [Validators.required, Validators.minLength(5), Validators.pattern(/^[0-9]+$/)]],
      specialInstruction: [null],
      latitude: [null],
      longitude: [null]
    })
  }

  get control() {
    return this.addressForm.controls;
  }

  editAddress(selected: any): void {
    this.addressForm.patchValue({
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
    this.saveAddress.forEach((address) => {
      if (address.value === this.addressForm.value.addressType) {
        address.selected = true;
      } else {
        address.selected = false;
      }
    });
  }

  saveAddressAs(saveAddress: any) {
    this.saveAddressControl = saveAddress.value;
    this.addressForm.get('addressType')?.setValue(this.saveAddressControl);

    this.saveAddress.forEach((address) => {
      if (address === saveAddress) {
        address.selected = true;
      } else {
        address.selected = false;
      }
    });
  }

  onSubmit() {
    this.isDisabled = true;
    if (this.addressForm.valid) {
      this.saveCustomerAddress();
      this.visibleAddress();
    } else {
      if(!this.isSearchedAddress){
      this.alertService.error('Please enter address!');}
      this.isDisabled = false;
      this.addressForm.markAllAsTouched();
    }
  }

  saveCustomerAddress(): void {
    const address = this.addressForm.value;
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
      if (this.addressList?.some((x: any) => {
        return (
          x.addressLine1?.toLowerCase().trim() === this.AddressModel.addressLine1?.toLowerCase().trim() &&
          x.addressLine2?.toLowerCase().trim() === this.AddressModel.addressLine2?.toLowerCase().trim() &&
          x.state?.toLowerCase().trim() === this.AddressModel.stateName?.toLowerCase().trim() &&
          x.city?.toLowerCase().trim() === this.AddressModel.cityName?.toLowerCase().trim() &&
          x.zipCode === this.AddressModel.zipCode &&
          x.specialInstruction?.toLowerCase().trim() === this.AddressModel.specialInstruction?.toLowerCase().trim()
        );
      })) {
        this.alertService.error('Address already exists!');
        this.add = false;
        return;
      } else {
        this.add = true;
      }
    }


    if (this.add) {
      this.addressService.AddCustomerAddress(model)
        .pipe(takeUntil(this.ngUnsubscribe$))
        .subscribe({
          next: res => {
            if (res?.data) {
              this.isDisabled = false;
              if (!this.isUpdateAddress) {
                this.alertService.success('The Address has been added successfully!');
                this.emitOnSuccess.emit(true);
                this.emitSaveAddressEvent.emit(res.data);
              } else {
                this.alertService.success('The Address details has been updated successfully!');
                this.emitOnSuccess.emit(true);
                this.emitSaveAddressEvent.emit(res.data);
              }
            }
          }, error: err => {
            this.alertService.error(err?.message?.message)
          }
        });
    }
  }

  closeAddAddress(): void {
    this.emitCancelAddAddress.emit();
  }

  onFocus(num: number): void {
    this.focusedInput = num;
  }

  ngAfterViewInit() {
    this.getPlaceAutocomplete();
  }

  getGoogleSearchData(data: GoogleSearchModel): void {
    this.addressForm.patchValue({
      addressLine1: data.addressLine1,
      cityName: data.city,
      stateName: data.state,
      stateShortName: data.stateShortName,
      zipCode: data.zipCode,
      latitude: data.lat,
      longitude: data.long
    });
    this.cdRef.detectChanges();
    this.isSearchedAddress = true;
    this.isAddressFormVisible = true;
  }

  private getPlaceAutocomplete() {
    if (this.addressInputRef) {
      const autocomplete = new google.maps.places.Autocomplete(this.addressInputRef.nativeElement, {
        componentRestrictions: { country: 'US' },
        types: [this.addressType]
      });

      google.maps.event.addListener(autocomplete, 'place_changed', () => {
        const place = autocomplete.getPlace();
        this.extractCityStateZip(place);
      });
    }
  }

  extractCityStateZip(place: any) {
    let cityName = '';
    let state = '';
    let zipcode = '';

    this.addressForm.patchValue({
      addressLine1: place.formatted_address
    });

    for (const component of place.address_components) {
      for (const type of component.types) {
        switch (type) {
          case 'locality': // City
            cityName = component.long_name;
            this.addressForm.patchValue({
              cityName: component.long_name
            });
            break;
          case 'administrative_area_level_1': // State
            state = component.long_name;
            this.addressForm.patchValue({
              stateName: component.long_name
            });
            break;
          case 'postal_code': // Zipcode
            zipcode = component.long_name;
            this.addressForm.patchValue({
              zipCode: component.long_name
            });
            break;
        }
      }
    }
    this.setZipCode();
  }

  async setZipCode() {
    const geoCoder = new google.maps.Geocoder();
    return await new Promise((resolve, reject) => {
      geoCoder.geocode({ address: this.addressForm?.get('addressLine1')?.value }, (results: any, status: any) => {
        if (results && results.length > 0) {
          this.GetMapAddress(results[0].address_components, results[0].geometry);
          this.setGeometry(results[0].geometry);
        } else {
          reject();
        }
      });
    });
  }

  public GetMapAddress(response: any, latlong: any): void {
    let addressLine1 = '';
    let temp = false;
    response.forEach((element: any) => {
      if (element.types.find((t: any) => t == 'street_number')) {
        addressLine1 = element.long_name;
      }
      if (element.types.find((t: any) => t == 'route')) {
        addressLine1 = addressLine1 + ' ' + element.long_name;
      }
      if (addressLine1 != '') {
        this.addressForm.patchValue({
          addressLine1: addressLine1
        });
      }
      if (element.types.find((t: any) => t == 'administrative_area_level_3')) {
        if (this.addressForm.value.addressLine1.value == '') {
          this.addressForm.patchValue({
            addressLine1: element.long_name
          });
        }
        else {
          this.addressForm.patchValue({
            addressLine2: element.long_name
          });
        }
      }
      if (element.types.find((t: any) => t == 'locality' || t == 'sublocality_level_1')) {
        this.addressForm.patchValue({
          cityName: element.long_name
        });
      }
      if (element.types.find((t: any) => t == 'administrative_area_level_1')) {
        this.addressForm.patchValue({
          stateName: element.long_name,
          stateShortName: element.short_name
        });
      }
      if (element.types.find((t: any) => t == 'postal_code')) {
        this.addressForm.patchValue({
          zipCode: element.long_name
        });
        temp = true;
      }
    });

    if (this.addressForm.value.zipCode == null || this.addressForm.value.zipCode == '') {
      const geoCoder = new google.maps.Geocoder();
      const lat = latlong.location.lat();
      const lng = latlong.location.lng();
      const latlng = new google.maps.LatLng(lat, lng);
      geoCoder.geocode({ 'location': latlng }, (res: any, status: any) => {
        if (status == google.maps.GeocoderStatus.OK) {
          if (res[0]) {
            for (let j = 0; j < res[0].address_components.length; j++) {
              if (res[0].address_components[j].types[0] == 'postal_code') {
                this.addressForm.patchValue({
                  zipCode: res[0].address_components[j].long_name
                });
              }
            }
          }
        }
      });
    }

    if (this.addressForm.value.cityName == '' || this.addressForm.value.cityName == null) {
      response.forEach((element: any) => {
        if (element.types.find((t: any) => t == 'administrative_area_level_3')) {
          this.addressForm.patchValue({
            cityName: element.long_name
          });
        }
      })
    }
    if (this.addressForm.value.cityName == null || this.addressForm.value.cityName == '') {
      const geoCoder = new google.maps.Geocoder();
      const lat = latlong.location.lat();
      const lng = latlong.location.lng();
      const latlng = new google.maps.LatLng(lat, lng);
      geoCoder.geocode({ 'location': latlng }, (res: any, status: any) => {
        if (status == google.maps.GeocoderStatus.OK) {
          if (res[0]) {
            for (let j = 0; j < res[0].address_components.length; j++) {
              if (res[0].address_components[j].types[0] == 'locality' || res[0].address_components[j].types[0] == 'sublocality_level_1'
                || res[0].address_components[j].types[0] == 'administrative_area_level_3') {

                const cityName = res[0].address_components[j].long_name;
                this.addressForm.patchValue({
                  cityName: res[0].address_components[j].long_name
                });

              }
            }
          }
        }
      });
    }
    if (temp) {
      this.emitOnDisableNextButtonEvent.emit(true)
    } else {
      this.emitOnDisableNextButtonEvent.emit(false)
    }
  }

  setGeometry(geometry: any): void {
    this.addressForm.patchValue({
      latitude: geometry.location.lat(),
      longitude: geometry.location.lng(),
    });
    this.emitOnAddressEnterEvent.emit(geometry.location);
  }

  visibleAddress() {
    this.visibleAdrressEmit.emit();
  }

  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }
}
