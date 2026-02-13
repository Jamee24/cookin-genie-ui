import { ToastrService } from 'ngx-toastr';
import {
  Component,
  OnInit,
  Output,
  ViewChild,
  EventEmitter,
  Input,
  OnDestroy,
  NgZone,
  Inject,
} from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import { Guid } from 'guid-typescript';
import { GooglePlaceDirective } from 'ngx-google-places-autocomplete';
import Swal from 'sweetalert2';
import { Subject, takeUntil } from 'rxjs';
import { ManageOrderService, addressType, DecryptKey, EncryptKey, TokenService, GoogleSearchModel } from '@cookingenie/utility';
import { DOCUMENT } from '@angular/common';
import { GoogleLocationSearchComponent } from '@cookingenie/google-location-search';
declare let google: any;

@Component({
  selector: 'app-add-new-address-form',
  templateUrl: './add-new-address-form.component.html',
  styleUrls: ['./add-new-address-form.component.scss'],
})
export class AddNewAddressFormComponent implements OnInit, OnDestroy {
  @ViewChild('placesRef') placesRef!: GooglePlaceDirective;
  @ViewChild('googleSearchComp') googleSearchComp!: GoogleLocationSearchComponent;
  @Input() address: any;
  @Input() genieId: any;
  @Input() customerId: any;
  @Input() selectedAddressItem: any = null;
  @Output() emitBackToList = new EventEmitter();
  @Output() emitOnAddNewAddress = new EventEmitter();
  public options = { componentRestrictions: { country: ['US'] } };
  public addNewAddressForm!: FormGroup;
  public addressTypes = addressType;
  public duplicateAddress = false;
  public encryptKey = EncryptKey;
  public decryptKey = DecryptKey;
  public isMobileView = false;
  public isSubmitDisabled = false;
  private ngUnsubscribe$ = new Subject();

  constructor(
    private fb: FormBuilder,
    private alertService: ToastrService,
    private tokenService: TokenService,
    private manageOrderService: ManageOrderService,
    private ngZone: NgZone,
    @Inject(DOCUMENT) private document: Document,
  ) { }

  ngOnInit(): void {
    this.isMobileView = false;
    this.initForm();
    if (this.selectedAddressItem) {
      this.addNewAddressForm.patchValue({
        AddressId: this.selectedAddressItem.addressId,
        AddressLine1: this.selectedAddressItem.addressLine1,
        AddressLine2: this.selectedAddressItem.addressLine2,
        AddressType: this.selectedAddressItem.addressTypeId,
        StateId: this.selectedAddressItem.stateId,
        CityId: this.selectedAddressItem.cityId,
        ZipId: this.selectedAddressItem.zipId,
        CountryId: this.selectedAddressItem.countryId,
        IsDefault: this.selectedAddressItem.isDefault,
        StateName: this.selectedAddressItem.state,
        StateShortName: this.selectedAddressItem.stateCode,
        CityName: this.selectedAddressItem.city,
        ZipCode: this.selectedAddressItem.zipCode,
        SpecialInstruction: this.selectedAddressItem.specialInstruction,
      });
    }
  }

  get control() {
    return this.addNewAddressForm.controls;
  }

  initForm(): void {
    this.addNewAddressForm = this.fb.group({
      AddressId: [Guid.EMPTY],
      AddressLine1: ['', Validators.required],
      AddressLine2: [''],
      StateId: [null],
      CityId: [null],
      AddressType: [4],
      IsDefault: [false],
      ZipId: [null],
      CountryId: ['1'],
      StateName: ['', [Validators.required]],
      CityName: ['', [Validators.required]],
      StateShortName: [],
      ZipCode: [
        '',
        [Validators.required, Validators.maxLength(5), Validators.minLength(5)],
      ],
      SpecialInstruction: [null],
      Latitude: [null],
      Longitude: [null],
    });
  }

  // tslint:disable-next-line: typedef
  getError(el) {
    switch (el) {
      case 'houseNo':
        if (this.control['AddressLine1'].hasError('required')) {
          return 'Address line 1 is required';
        }
        break;
      case 'StateId':
        if (this.control['StateName'].hasError('required')) {
          return 'State is required';
        }
        break;
      case 'cityId':
        if (this.control['CityName'].hasError('required')) {
          return 'City is required';
        }
        break;
      case 'zipCode':
        if (this.control['ZipCode'].hasError('required')) {
          return 'Zipcode is required';
        }
        break;
      case 'zipCodemax':
        if (this.control['ZipCode'].hasError('maxlength')) {
          return 'Max length should be 5 digit';
        }
        break;
      case 'zipCodemin':
        if (this.control['ZipCode'].hasError('minlength')) {
          return 'Min length should be 5 digit';
        }
        break;
      default:
        return '';
    }
  }

  goBackToList(): void {
    this.emitBackToList.emit(true);
  }

  handleAddressChange(address: any): void {
    this.initializeAddressFromGoogle(
      address.address_components,
      address.geometry
    );
    this.setGeometry(address.geometry);
  }
  setGeometry(geometry: any) {
    this.addNewAddressForm.patchValue({
      Latitude: geometry.location.lat(),
      Longitude: geometry.location.lng(),
    });
  }
  async setZipCode() {
    {
      let that = this;
      const geoCoder = new google.maps.Geocoder();
      return await new Promise((resolve, reject) => {
        geoCoder.geocode(
          { address: this.addNewAddressForm.controls.AddressLine1.value },
          (results, status) => {
            if (results.length > 0) {
              that.initializeAddressFromGoogle(
                results[0].address_components,
                results[0].geometry
              );
              that.setGeometry(results[0].geometry);
            } else {
              // this.validErr = true;
              reject();
            }
          }
        );
      });
    }
  }
  initializeAddressFromGoogle(addressFormat: any, latlong: any): void {
    let that = this;
    that.addNewAddressForm.patchValue({
      AddressLine1: '',
      AddressLine2: '',
      CityName: '',
      StateName: '',
      ZipCode: '',
    });
    let addressLine1 = '';
    addressFormat.forEach(function (element) {
      if (element.types.find((t) => t == 'street_number')) {
        addressLine1 = element.long_name;
      }
      if (element.types.find((t) => t == 'route')) {
        addressLine1 = addressLine1 + ' ' + element.long_name;
      }
      if (addressLine1 != '') {
        that.addNewAddressForm.patchValue({
          AddressLine1: addressLine1,
        });
      }

      if (element.types.find((t) => t == 'administrative_area_level_3')) {
        if (that.addNewAddressForm.controls.AddressLine1.value == '') {
          that.addNewAddressForm.patchValue({
            AddressLine1: element.long_name,
          });
        } else {
          that.addNewAddressForm.patchValue({
            AddressLine2: element.long_name,
          });
        }
      }
      if (
        element.types.find((t) => t == 'locality' || t == 'sublocality_level_1')
      ) {
        that.addNewAddressForm.patchValue({
          CityName: element.long_name,
        });
      }

      if (element.types.find((t) => t == 'administrative_area_level_1')) {
        that.addNewAddressForm.patchValue({
          StateName: element.long_name,
          StateShortName: element.short_name,
        });
      }
      if (element.types.find((t) => t == 'postal_code')) {
        that.addNewAddressForm.patchValue({
          ZipCode: element.long_name,
        });
      }
    });
    if (
      that.addNewAddressForm.controls.ZipCode.value == null ||
      that.addNewAddressForm.controls.ZipCode.value == ''
    ) {
      const geoCoder = new google.maps.Geocoder();
      const lat = latlong.location.lat();
      const lng = latlong.location.lng();
      const latlng = new google.maps.LatLng(lat, lng);
      geoCoder.geocode({ location: latlng }, (res, status) => {
        if (status == google.maps.GeocoderStatus.OK) {
          if (res[0]) {
            for (let j = 0; j < res[0].address_components.length; j++) {
              if (res[0].address_components[j].types[0] == 'postal_code') {
                that.addNewAddressForm.patchValue({
                  ZipCode: res[0].address_components[j].long_name,
                });
              }
            }
          }
        }
      });
    }
    if (
      that.addNewAddressForm.controls.CityName.value == '' ||
      that.addNewAddressForm.controls.CityName.value == null
    ) {
      addressFormat.forEach(function (element: any) {
        if (
          element.types.find((t: any) => t == 'administrative_area_level_3')
        ) {
          that.addNewAddressForm.patchValue({
            CityName: element.long_name,
          });
        }
      });
    }

    if (
      that.addNewAddressForm.controls.CityName.value == null ||
      that.addNewAddressForm.controls.CityName.value == ''
    ) {
      const geoCoder = new google.maps.Geocoder();
      const lat = latlong.location.lat();
      const lng = latlong.location.lng();
      const latlng = new google.maps.LatLng(lat, lng);
      geoCoder.geocode({ location: latlng }, (res, status) => {
        if (status == google.maps.GeocoderStatus.OK) {
          if (res[0]) {
            for (let j = 0; j < res[0].address_components.length; j++) {
              if (
                res[0].address_components[j].types[0] == 'locality' ||
                res[0].address_components[j].types[0] ==
                'sublocality_level_1' ||
                res[0].address_components[j].types[0] ==
                'administrative_area_level_3'
              ) {
                that.addNewAddressForm.patchValue({
                  CityName: res[0].address_components[j].long_name,
                });
              }
            }
          }
        }
      });
    }
  }

  onSubmitAddressForm() {
    this.isSubmitDisabled = true;
    this.addNewAddressForm.markAllAsTouched();
    // if (this.address.length == 0) {
    if (this.addNewAddressForm.invalid) {
      this.isSubmitDisabled = false;
      return true;
    } else {
      this.address.forEach((x) => {
        let exist =
          x.addressLine1 ==
          this.addNewAddressForm.controls.AddressLine1.value &&
          x.addressLine2 ==
          this.addNewAddressForm.controls.AddressLine2.value &&
          x.state == this.addNewAddressForm.controls.StateName.value &&
          x.city == this.addNewAddressForm.controls.CityName.value &&
          x.zipCode == this.addNewAddressForm.controls.ZipCode.value &&
          x.addressTypeId ==
          this.addNewAddressForm.controls.AddressType.value &&
          x.specialInstruction ==
          this.addNewAddressForm.controls.SpecialInstruction.value;
        if (exist) {
          this.duplicateAddress = true;
        }
      });
      if (this.duplicateAddress) {
        Swal.fire({
          allowOutsideClick: false,
          allowEscapeKey: false,
          icon: 'error',
          title: 'Oops...',
          text: 'This address is already registered, Please select the address from the address list.',
        }).then((result) => {
          if (result.value) {
            this.isSubmitDisabled = false;
            return;
            // this.isTermNotChecked = true;
          }
        });
        this.duplicateAddress = false;
        // this.addRessToggle = false;
        return true;
      } else {
        this.manageOrderService
          .validateCoverageArea(
            this.genieId,
            this.addNewAddressForm.controls.ZipCode.value
          )
          .pipe(takeUntil(this.ngUnsubscribe$))
          .subscribe((resp) => {
            if (resp?.data) {
              const addressmodel = {
                UserId: this.customerId,
                AddressModel: this.addNewAddressForm.value,
              };
              this.manageOrderService
                .addUserAddress(addressmodel)
                .pipe(takeUntil(this.ngUnsubscribe$))
                .subscribe((res) => {
                  this.duplicateAddress = false;
                  let emitObj = {
                    addressId: res?.data,
                    fullAddress:
                      addressmodel.AddressModel.AddressLine1 +
                      ', ' +
                      (addressmodel.AddressModel.AddressLine2
                        ? addressmodel.AddressModel.AddressLine2 + ', '
                        : '') +
                      addressmodel.AddressModel.CityName +
                      ', ' +
                      addressmodel.AddressModel.StateName +
                      ', ' +
                      addressmodel.AddressModel.ZipCode,
                    addressInstruction:
                      addressmodel.AddressModel.SpecialInstruction,
                  };
                  this.emitOnAddNewAddress.emit(emitObj);
                  let message =
                    addressmodel.AddressModel.AddressId != Guid.EMPTY
                      ? 'Address updated successfully!'
                      : 'Address added successfully!';
                  this.alertService.success(message);
                  this.isSubmitDisabled = false;
                });
            } else {
              Swal.fire({
                allowOutsideClick: false,
                allowEscapeKey: false,
                icon: 'error',
                title: 'Oops...',
                text: 'The address is outside the service area for this Genie..',
              }).then((result) => {
                if (result.value) {
                  this.isSubmitDisabled = false;
                }
              });
            }
          });
      }
    }
  }



  getGoogleSearchData(data: GoogleSearchModel): void {
    if (data) {
      this.addNewAddressForm.patchValue({
        Latitude: data.lat,
        Longitude: data.long,
        AddressLine1: data.addressLine1 ? data.addressLine1 : '',
        AddressLine2: data.addressLine2 ? data.addressLine2 : '',
        CityName: data.city ? data.city : '',
        StateName: data.state ? data.state : '',
        StateShortName: data.stateShortName ? data.stateShortName : '',
        ZipCode: data.zipCode ? data.zipCode : ''
      });
      if (!this.control['addressLine1'].value && this.googleSearchComp) this.googleSearchComp.addressInputRef.nativeElement.value = '';
    }
  }
  handleAddressValue(value: string): void {
    this.control['AddressLine1'].patchValue(value ? value : '');
  }

  // ON DESTROY UNSUBSCRIBE THE SUBSCRIPTION
  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }
}
