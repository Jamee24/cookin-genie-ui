import { AfterViewInit, ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, EventEmitter, Inject, Input, NgZone, Output, ViewChild, forwardRef } from '@angular/core';
import { CommonModule, DOCUMENT } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Subject, debounceTime, takeUntil } from 'rxjs';
import { GoogleSearchModel } from '@cookingenie/utility';
import { FormControl, FormsModule, NG_VALUE_ACCESSOR, ReactiveFormsModule } from '@angular/forms';
declare let google: any;

@Component({
  selector: 'app-google-location-search',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './google-location-search.component.html',
  styleUrl: './google-location-search.component.scss',
  // providers: [
  //   {
  //     provide: NG_VALUE_ACCESSOR,
  //     useExisting: forwardRef(() => GoogleLocationSearchComponent),
  //     multi: true
  //   }
  // ]
})
export class GoogleLocationSearchComponent implements AfterViewInit {

  @ViewChild('addressInputRef') addressInputRef!: ElementRef<HTMLInputElement>;
  @Output() emitData = new EventEmitter<GoogleSearchModel>();
  @Output() emitValue = new EventEmitter<string>();
  @Input() name = '';
  @Input() value = '';
  @Input() class = 'form-control';
  @Input() placeholder = 'Search address'
  public addressType = 'geocode';
  public addressModel = {} as GoogleSearchModel;
  private modelChanged = new Subject<string>();
  private ngUnsubscribe$ = new Subject<void>();
  private valueChanges = new Subject<any>();
  private touches = new Subject();

  constructor(
    private http: HttpClient,
    private ngZone: NgZone,
    private cdr: ChangeDetectorRef,
    @Inject(DOCUMENT) private document: Document,
  ) { }

  ngAfterViewInit() {
    this.getPlaceAutocomplete();

    this.modelChanged
      .pipe(debounceTime(500), takeUntil(this.ngUnsubscribe$))
      .subscribe((val: string) => {
        this.emitValue.emit(val);
      });
  }

  // writeValue(input: string) {
  //   this.value = input;
  //   this.cdr.detectChanges();
  // }

  // registerOnChange(fn: any): void {
  //   this.valueChanges.subscribe(fn);
  // }

  // registerOnTouched(fn: any): void {
  //   this.touches.subscribe(fn);
  // }

  handleChange(val: string): void {
    this.modelChanged.next(val);
  }

  // onChange: any = () => {
  //   // Empty
  // }
  // onTouch: any = () => {}
  // registerOnChange(fn: any): void {
  //   this.onChange = fn;
  // }
  // registerOnTouched(fn: any): void {
  //   this.onTouch = fn;
  // }

  private getPlaceAutocomplete() {
    if (this.addressInputRef) {

      if (!this.isGoogleLibExists()) {
        throw new Error("Google maps library can not be found");
      }

      this.document.querySelectorAll('.pac-container').forEach(e => e.remove());

      const autocomplete = new google.maps.places.Autocomplete(this.addressInputRef.nativeElement, {
        componentRestrictions: { country: 'US' },
        types: [this.addressType]
      });

      if (!autocomplete) {
        throw new Error("Autocomplete is not initialized");
      }

      if (autocomplete.addEventListener !== null) {
        google.maps.event.addListener(autocomplete, 'place_changed', () => {
          this.ngZone.run(() => {
            const place = autocomplete.getPlace();
            this.addressModel = {} as GoogleSearchModel;
            this.searchZipCode(place);
          });
        });
      }
    }
  }

  async searchZipCode(place: any) {
    const geoCoder = new google.maps.Geocoder();
    let hasFoundPostalCode = false;
    this.addressModel.addressLine1 = '';
    this.addressModel.addressLine2 = '';
    if (place) {
      this.addressModel.formattedAddress = place.formatted_address;
      this.addressModel.lat = place.geometry.location.lat();
      this.addressModel.long = place.geometry.location.lng();
      place.address_components.forEach((element: any) => {
        this.patchAddressModel(element);
        if (this.addressModel.zipCode) {
          hasFoundPostalCode = true;
        }
      });
      if (!hasFoundPostalCode) {
        const lat = place.geometry.location.lat();
        const lng = place.geometry.location.lng();
        const latlng = new google.maps.LatLng(lat, lng);
        geoCoder.geocode({ location: latlng }, (res: any, status: any) => {
          if (status == google.maps.GeocoderStatus.OK) {
            if (res[0]) {
              for (let j = 0; j < res[0].address_components.length; j++) {
                this.patchAddressModel(res[0].address_components[j]);
              }
              this.emitData.emit(this.addressModel);
            }
          }
        });
      } else {
        this.emitData.emit(this.addressModel);
      }
    }
  }

  patchAddressModel(element: any): void {
    if (element.types.find((t: any) => t == 'street_number')) {
      this.addressModel.addressLine1 = element.long_name;
    }
    if (element.types.find((t: any) => t == 'route')) {
      this.addressModel.addressLine1 = this.addressModel.addressLine1 + ' ' + element.long_name;
    }
    if (element.types.find((t: any) => t == 'administrative_area_level_3')) {
      if (this.addressModel.addressLine1 == '') {
        this.addressModel.addressLine1 = element.long_name;
      } else {
        this.addressModel.addressLine2 = element.long_name;
      }
    }
    if (element.types.find((t: any) => t == 'locality' || t == 'sublocality_level_1')) {
      this.addressModel.city = element.long_name
    }
    if (element.types.find((t: any) => t == 'locality' || t == 'sublocality_level_1')) {
      this.addressModel.city = element.long_name
    }
    if (element.types.find((t: any) => t == 'administrative_area_level_1')) {
      this.addressModel.state = element.long_name
      this.addressModel.stateShortName = element.short_name
    }
    if (element.types.find((t: any) => t == 'postal_code')) {
      this.addressModel.zipCode = element.long_name;
    }
  }

  getIpGeoLocationSecond() {
    return this.http.get('https://ipinfo.io/?token=49d0b811517cec');
  }

  GetIPAddress() {
    try {
      this.getIpGeoLocationSecond()
        .pipe(takeUntil(this.ngUnsubscribe$))
        .subscribe((loc: any) => {
          this.addressModel.city = loc.city;
          this.addressModel.state = loc.region;
          this.addressModel.zipCode = loc.postal;
          this.addressModel.country = loc.country;
          this.emitData.emit(this.addressModel);
          this.addressInputRef.nativeElement.value = loc.postal;
        });
    } catch (e) {
      // empty
    }
  }

  private isGoogleLibExists(): boolean {
    return !(!google || !google.maps || !google.maps.places);
  }
}
