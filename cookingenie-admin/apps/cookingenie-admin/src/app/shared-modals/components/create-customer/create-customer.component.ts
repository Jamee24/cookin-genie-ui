import {
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  NgForm,
  Validators,
} from '@angular/forms';
import { Guid } from 'guid-typescript';
import { ToastrService } from 'ngx-toastr';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { GenieService, Regexp, RoleTypes, CustomerService, IAddressModel, ICustomerModel, GoogleSearchModel, } from '@cookingenie/utility';
import { GoogleLocationSearchComponent } from '@cookingenie/google-location-search';

@Component({
  selector: 'app-create-customer',
  templateUrl: './create-customer.component.html',
  styleUrls: ['./create-customer.component.scss'],
})
export class CreateCustomerComponent implements OnInit {
  @ViewChild('f') form!: NgForm;
  @ViewChild('googleSearchComp') googleSearchComp!: GoogleLocationSearchComponent;
  public emailPattern = Regexp.email;
  public options = { componentRestrictions: { country: ['US'] } };
  public isPhoneExist = false;
  public isEmailExist = false;
  public isNumberVOIP = false;
  @Output() emitCloseEvent = new EventEmitter();
  @Input() openFrom: any;
  public ngUnsubscribe$ = new Subject();
  public obj = { apiCalled: false, isClose: false, newCustomerId: Guid.EMPTY };
  public customerModel = {} as ICustomerModel;
  constructor(
    private formBuilder: FormBuilder,
    private customerService: CustomerService,
    private genieService: GenieService,
    private alertService: ToastrService
  ) {
    // this.createDynamicForm();
    this.customerModel.addressModel = {} as IAddressModel;
    this.customerModel.id = Guid.EMPTY;
    this.customerModel.email = null;
    this.customerModel.phoneNumber = null;
    this.customerModel.IsNew = true;
    this.customerModel.RoleId = RoleTypes.Customer;
    this.customerModel.firstName = null;
    this.customerModel.lastName = null;
    this.customerModel.addressModel.zipId = null;
    this.customerModel.addressModel.addressType = 4;
    this.customerModel.Password = null;
    this.customerModel.addressModel.addressId = Guid.EMPTY;
    this.customerModel.addressModel.cityId = null;
    this.customerModel.addressModel.stateId = null;
    this.customerModel.addressModel.countryId = 1;
    this.customerModel.addressModel.StateName = '';
    this.customerModel.addressModel.StateShortName = '';
    this.customerModel.addressModel.CityName = '';
    this.customerModel.addressModel.latitude = null;
    this.customerModel.addressModel.longitude = null;
    this.customerModel.addressModel.addressLine1 = '';
    this.customerModel.addressModel.addressLine2 = '';
  }

  ngOnInit(): void {
    //this.initiliazeData()
  }

  async setZipCode() {
    {
      let that = this;
      const geoCoder = new google.maps.Geocoder();
      return await new Promise((resolve, reject) => {
        geoCoder.geocode({ address: 'asdasd' }, (results, status) => {
          if (results.length > 0) {
            that.GetMapAddress(
              results[0].address_components,
              results[0].geometry
            );
            that.setGeometry(results[0].geometry);
          } else {
            reject(false);
          }
        });
      });
    }
  }
  handleAddressChange(event): void {
    this.GetMapAddress(event.address_components, event?.geometry);
    if (event.geometry != undefined) {
      this.setGeometry(event.geometry);
    }
  }
  GetMapAddress(response: any, latlong: any): void {
    if (response != undefined) {
      let that = this;
      let addressLine1 = '';
      that.customerModel.addressModel.addressLine1 = null;
      that.customerModel.addressModel.addressLine2 = null;
      that.customerModel.addressModel.CityName = null;

      this.customerModel.addressModel.addressType = 4;
      that.customerModel.addressModel.StateName = null;
      that.customerModel.addressModel.StateShortName = null;
      that.customerModel.addressModel.latitude = null;
      that.customerModel.addressModel.longitude = null;
      that.customerModel.addressModel.zipCode = null;
      response.forEach((element) => {
        if (element.types.find((t) => t == 'street_number')) {
          addressLine1 = element.long_name;
        }
        if (element.types.find((t) => t == 'route')) {
          addressLine1 = addressLine1 + ' ' + element.long_name;
        }
        if (addressLine1 != '') {
          that.customerModel.addressModel.addressLine1 = addressLine1;
        }
        if (element.types.find((t) => t == 'administrative_area_level_3')) {
          if (that.customerModel.addressModel.addressLine1 == '') {
            that.customerModel.addressModel.addressLine1 = element.long_name;
          } else {
            that.customerModel.addressModel.addressLine2 = element.long_name;
          }
        }
        if (
          element.types.find(
            (t) => t == 'locality' || t == 'sublocality_level_1'
          )
        ) {
          that.customerModel.addressModel.CityName = element.long_name;
        }
        if (
          element.types.find((t: any) => t == 'administrative_area_level_3')
        ) {
          that.customerModel.addressModel.CityName = element.long_name;
        }
        if (element.types.find((t) => t == 'administrative_area_level_1')) {
          that.customerModel.addressModel.StateName = element.long_name;
          that.customerModel.addressModel.StateShortName = element.short_name;
        }
        if (element.types.find((t) => t == 'postal_code')) {
          that.customerModel.addressModel.zipCode = element.long_name;
        }
      });
      if (
        that.customerModel.addressModel.zipCode == null ||
        that.customerModel.addressModel.zipCode == ''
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
                  that.customerModel.addressModel.zipCode =
                    res[0].address_components[j].long_name;
                }
              }
            }
          }
        });
      }
    }
  }

  setGeometry(geometry: any): void {
    this.customerModel.addressModel.latitude = geometry.location.lat();
    this.customerModel.addressModel.longitude = geometry.location.lng();
  }

  onCheckEmailExist(): void {
    if (this.customerModel.email) {
      const payload = {
        email: this.customerModel.email,
        userId: this.customerModel.id,
        roleId: RoleTypes.Customer,
      };
      this.genieService
        .CheckEmailExist(payload)
        .pipe(takeUntil(this.ngUnsubscribe$))
        .subscribe((res) => {
          this.isEmailExist = res.data;
        });
    }
  }

  onCheckPhoneUnique(): void {
    this.isNumberVOIP = false;
    if (this.customerModel.phoneNumber) {
      this.genieService
        .CheckVOIPNumber(this.customerModel.phoneNumber)
        .pipe(takeUntil(this.ngUnsubscribe$))
        .subscribe((res) => {
          if (res?.data?.isVoip) {
            this.isNumberVOIP = res?.data?.isVoip;
          } else {
            const payload = {
              phoneNumber: this.customerModel.phoneNumber,
              userId: this.customerModel.id,
              roleId: RoleTypes.Customer,
            };
            this.genieService
              .CheckPhoneNumberExist(payload)
              .pipe(takeUntil(this.ngUnsubscribe$))
              .subscribe((res) => {
                this.isPhoneExist = res.data;
              });
          }
        });
    }
  }

  onSubmit() {
    if (this.isEmailExist || this.isPhoneExist || this.isNumberVOIP) {
      return;
    } else {
      if (this.customerModel.referralCode) {
        const model = {
          ReferralCode: this.customerModel.referralCode,
          Email: this.customerModel.email,
          Phone: this.customerModel.phoneNumber,
          Name: this.customerModel.firstName + '' + this.customerModel.lastName,
          DeliveryBy: 'N/A',
          Flag: true,
        };
        this.customerModel.referralRequest = model;
      }
      this.customerService
        .registerNewUser(this.customerModel)
        .subscribe((result) => {
          this.alertService.success('Customer create successfully');
          this.obj.apiCalled = true;
          this.obj.newCustomerId = result.data;
          this.closeComponent();
        });
    }
  }
  closeComponent(): void {
    this.emitCloseEvent.emit(this.obj);
  }

  getGoogleSearchData(data: GoogleSearchModel): void {
    if (data && this.customerModel && this.customerModel.addressModel) {
      this.customerModel.addressModel.latitude = data.lat;
      this.customerModel.addressModel.longitude = data.long;
      this.customerModel.addressModel.addressLine1 = data.addressLine1 ? data.addressLine1 : '';
      this.customerModel.addressModel.addressLine2 = data.addressLine2 ? data.addressLine2 : '';
      this.customerModel.addressModel.CityName = data.city ? data.city : '';
      this.customerModel.addressModel.StateName = data.state ? data.state : '';
      this.customerModel.addressModel.StateShortName = data.stateShortName ? data.stateShortName : '';
      this.customerModel.addressModel.zipCode = data.zipCode ? data.zipCode : '';
      if (!this.customerModel.addressModel.addressLine1 && this.googleSearchComp) this.googleSearchComp.addressInputRef.nativeElement.value = '';
    }
  }
  handleAddressValue(value: string): void {
    if (this.customerModel.addressModel) {
      this.customerModel.addressModel.addressLine1 = value ? value : '';
    }
  }
  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
    document.body.classList.remove('overflow-hidden');
  }
}
