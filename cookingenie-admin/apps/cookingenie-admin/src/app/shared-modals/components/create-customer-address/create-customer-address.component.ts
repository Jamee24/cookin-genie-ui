import {
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';
import { NgForm } from '@angular/forms';
import { Guid } from 'guid-typescript';
import { ToastrService } from 'ngx-toastr';
import { Subject } from 'rxjs';
import { CustomerService, GoogleSearchModel, IAddressModel } from '@cookingenie/utility';
import { GoogleLocationSearchComponent } from '@cookingenie/google-location-search';

@Component({
  selector: 'app-create-customer-address',
  templateUrl: './create-customer-address.component.html',
  styleUrls: ['./create-customer-address.component.scss'],
})
export class CreateCustomerAddressComponent implements OnInit {
  @ViewChild('f') form!: NgForm;
  @ViewChild('googleSearchComp') googleSearchComp!: GoogleLocationSearchComponent;
  //public emailPattern = Regexp.email;
  public options = { componentRestrictions: { country: ['US'] } };
  public isPhoneExist = false;
  public isEmailExist = false;
  @Output() emitCloseEvent = new EventEmitter();
  @Input() openFrom: any;
  @Input() userId = Guid.EMPTY;
  public ngUnsubscribe$ = new Subject();
  public obj = { apiCalled: false, isClose: false, newCustomerId: Guid.EMPTY };
  public addressModel = {} as IAddressModel;
  constructor(
    private customerService: CustomerService,
    private alertService: ToastrService
  ) {
    this.addressModel.addressId = Guid.EMPTY;
    this.addressModel.cityId = null;
    this.addressModel.stateId = null;
    this.addressModel.countryId = 1;
    this.addressModel.addressLine1 = null;
    this.addressModel.addressLine2 = null;
    this.addressModel.StateName = null;
    this.addressModel.StateShortName = null;
    this.addressModel.CityName = null;
    this.addressModel.latitude = null;
    this.addressModel.longitude = null;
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
    this.GetMapAddress(event.address_components, event.geometry);
    if (event.geometry != undefined) {
      this.setGeometry(event.geometry);
    }
  }
  GetMapAddress(response: any, latlong: any): void {
    if (response != undefined) {
      let that = this;
      let addressLine1 = '';
      that.addressModel.addressLine1 = null;
      that.addressModel.addressLine2 = null;
      that.addressModel.CityName = null;

      this.addressModel.addressType = 4;
      that.addressModel.StateName = null;
      that.addressModel.StateShortName = null;
      that.addressModel.latitude = null;
      that.addressModel.longitude = null;
      that.addressModel.zipCode = null;
      response.forEach((element) => {
        if (element.types.find((t) => t == 'street_number')) {
          addressLine1 = element.long_name;
        }
        if (element.types.find((t) => t == 'route')) {
          addressLine1 = addressLine1 + ' ' + element.long_name;
        }
        if (addressLine1 != '') {
          that.addressModel.addressLine1 = addressLine1;
        }
        if (element.types.find((t) => t == 'administrative_area_level_3')) {
          if (that.addressModel.addressLine1 == '') {
            that.addressModel.addressLine1 = element.long_name;
          } else {
            that.addressModel.addressLine2 = element.long_name;
          }
        }
        if (
          element.types.find(
            (t) => t == 'locality' || t == 'sublocality_level_1'
          )
        ) {
          that.addressModel.CityName = element.long_name;
        }

        if (element.types.find((t) => t == 'administrative_area_level_1')) {
          that.addressModel.StateName = element.long_name;
          that.addressModel.StateShortName = element.short_name;
        }
        if (element.types.find((t) => t == 'postal_code')) {
          that.addressModel.zipCode = element.long_name;
        }
      });
      if (
        that.addressModel.zipCode == null ||
        that.addressModel.zipCode == ''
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
                  that.addressModel.zipCode =
                    res[0].address_components[j].long_name;
                }
              }
            }
          }
        });
      }
      if (
        that.addressModel.CityName == '' ||
        that.addressModel.CityName == null
      ) {
        response.forEach(function (element: any) {
          if (
            element.types.find((t: any) => t == 'administrative_area_level_3')
          ) {
            that.addressModel.CityName = element.long_name;
          }
        });
      }
      if (
        that.addressModel.CityName == null ||
        that.addressModel.CityName == ''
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
                  that.addressModel.CityName =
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
    this.addressModel.latitude = geometry.location.lat();
    this.addressModel.longitude = geometry.location.lng();
  }

  onSubmit() {
    var model = {
      AddressModel: this.addressModel,
      UserId: this.userId,
    };
    this.customerService.addUserAddress(model).subscribe((result) => {
      this.alertService.success('Customer create successfully');
      this.obj.apiCalled = true;
      this.obj.newCustomerId = result.data;
      this.closeComponent();
    });
  }
  closeComponent(): void {
    this.emitCloseEvent.emit(this.obj);
  }
  getGoogleSearchData(data: GoogleSearchModel): void {
    if (data && this.addressModel) {
      this.addressModel.latitude = data.lat;
      this.addressModel.longitude = data.long;
      this.addressModel.addressLine1 = data.addressLine1 ? data.addressLine1 : '';
      this.addressModel.addressLine2 = data.addressLine2 ? data.addressLine2 : '';
      this.addressModel.CityName = data.city ? data.city : '';
      this.addressModel.CityName = data.city ? data.city : '';
      this.addressModel.StateName = data.state ? data.state : '';
      this.addressModel.StateShortName = data.stateShortName ? data.stateShortName : '';
      this.addressModel.zipCode = data.zipCode ? data.zipCode : '';
      if (!this.addressModel.addressLine1 && this.googleSearchComp) this.googleSearchComp.addressInputRef.nativeElement.value = '';
    }
  }
  handleAddressValue(value: string): void {
    this.addressModel.addressLine1 = value ? value : '';
  }
  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
    document.body.classList.remove('overflow-hidden');
  }
}
