/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  AfterViewInit,
  Component,
  ElementRef,
  EventEmitter,
  Inject,
  Input,
  NgZone,
  Output,
  ViewChild,
} from '@angular/core';
import { CommonModule, DOCUMENT } from '@angular/common';
import { FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IconsComponent } from '@cookingenie/icons';
import { CalendarComponent } from '@cookingenie/calendar';
import { CounterComponent } from '@cookingenie/counter';
import { SearchService } from '../search.service';
import { ClickOutsideDirective } from '../click-outside.directive';
import { ButtonModule } from '@cookingenie/button';
import { Router } from '@angular/router';
import { DEFAULT_DATE_MONTH_DAY_YEAR, Search, SearchDate, SearchLocation, SlideAnimation, deepClone } from '@cookingenie/utility';
import { timer } from 'rxjs';
import { format } from 'date-fns';
import { initialSearchState } from '@cookingenie/data-store';
declare let google: any;

@Component({
  selector: 'cg-search',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    IconsComponent,
    ButtonModule,
    CalendarComponent,
    CounterComponent,
    ClickOutsideDirective,
  ],
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.scss'],
  animations: [SlideAnimation]
  // changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SearchComponent implements AfterViewInit {
  @ViewChild('addressInputRef') addressInputRef!: ElementRef;
  @ViewChild('calendarDropdownContainer')
  calendarDropdownContainer!: ElementRef;
  @ViewChild('datePickInput') datePickInput!: ElementRef;
  @Output() emitSelectedAddress = new EventEmitter<any>();
  @Output() emitSelectedDate = new EventEmitter<any>();
  @Output() emitGuest = new EventEmitter<number>();
  @Output() emitApplySearch = new EventEmitter<any>();
  @Output() emitClearSearch = new EventEmitter<any>();
  @Input() searchType = 'compact';
  @Input() focusedInput = 0;
  @Input() form!: FormGroup;
  @Input() controlAddress = '';
  @Input() guestNumber = 2;
  @Input() date: string | null | undefined | Date = '';
  @Input() zip = '';
  @Input() searchModel = {} as Search;
  public isCalendarDropdownVisible = false;
  public isGuestDropdownVisible = false;
  public zipCode = '';
  public formattedAddress = '';
  public lat = 0;
  public long = 0;
  public zipCodeError = false;
  public addressType = 'geocode';
  public hasLocationSelected = false;
  public selectedDate!: Date | null;

  constructor(
    private searchService: SearchService,
    private router: Router,
    private ngZone: NgZone,
    @Inject(DOCUMENT) private document: Document,
  ) { }

  ngAfterViewInit() {
    this.isHomePage(this.router.url);
    this.getPlaceAutocomplete();
    if (this.searchModel?.date?.preferredDate) {
      const _date = this.searchModel.date.preferredDate.substring(0, 10);
      const splitDate = _date.split('-');
      this.selectedDate = new Date(Number(splitDate[0]), Number(splitDate[1]) - 1, Number(splitDate[2]), 0, 0, 0)
      // this.selectedDate = new Date(this.searchModel.date.preferredDate)
    }
    if (this.focusedInput === 1) {
      this.addressInputRef?.nativeElement.focus();
    }
  }

  async onMainSearchSubmit(): Promise<void> {
    let res: any;
    // let locModal = {} as SearchLocation;
    let locModal = deepClone(this.searchModel.location);
    if (!this.hasLocationSelected) {
      if (this.searchModel.location['formattedAddress'] !== this.form.controls['formattedAddress'].value && this.form.controls['formattedAddress'].value) {
        res = await this.setZipCode();
        locModal = res;
      } else if (!this.form.controls['formattedAddress'].value) {
        this.zipCodeError = false;
        locModal.formattedAddress = '';
        locModal.zipCode = ''
        locModal.latitude = null;
        locModal.longitude = null;
      }
    }
    if (this.zipCodeError) {
      return;
    } else {
      if (!this.hasLocationSelected) {
        this.emitSelectedAddress.emit(locModal);
      }
      this.emitSelectedDate.emit(this.searchModel.date);
      this.emitGuest.emit(this.searchModel.portion);
      timer(500).subscribe(() => this.emitApplySearch.emit(this.isHomePage));
      this.hasLocationSelected = false;
    }
  }

  onClearSearch(): void {
    this.searchModel = deepClone(initialSearchState.searchInfo);
    this.form.reset();
    this.emitClearSearch.next({ isClear: true, isHomePage: this.isHomePage });
  }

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
            this.searchZipCode(place);
          });
        });
      }
    }
    // if (this.addressInputRef) {
    //   const autocomplete = new google.maps.places.Autocomplete(
    //     this.addressInputRef.nativeElement,
    //     {
    //       componentRestrictions: { country: 'US' },
    //       types: [this.addressType], // 'establishment' / 'address' / 'geocode'
    //     }
    //   );
    //   const hasDownBeenPressed = false;
    //   const searchInput = this.document.getElementById('googlePlaceSearchInput');
    //   // google.maps.event.addDomListener(searchInput, "keydown", (e: any) => {
    //     google.maps.event.addEventListener(searchInput, "keydown", (e: any) => {
    //     // Maps API e.stopPropagation();
    //     e.cancelBubble = true;
    //     // If enter key, or tab key
    //     if (e.keyCode === 13 || e.keyCode === 9) {
    //       // If user isn't navigating using arrows and this hasn't ran yet
    //       if (!hasDownBeenPressed && !e.hasRanOnce) {
    //         google.maps.event.trigger(e.target, "keydown", {
    //           keyCode: 40,
    //           hasRanOnce: true
    //         });
    //       }
    //     }
    //   });
    //   google.maps.event.addListener(autocomplete, 'place_changed', () => {
    //     const place = autocomplete.getPlace();
    //     this.searchZipCode(place);
    //   });
    // }
  }

  async searchZipCode(place: any) {
    let hasFoundPostalCode = false;
    let searchResByLatLong: any;
    let location = {} as SearchLocation;
    if (place) {
      place.address_components.forEach((element: any) => {
        if (element.types.find((t: any) => t == 'postal_code')) {
          this.zipCode = element.long_name;
          this.formattedAddress = place.formatted_address;
          this.lat = place.geometry.location.lat();
          this.long = place.geometry.location.lng();
          hasFoundPostalCode = true;
          this.zipCodeError = false;
          location = {
            zipCode: this.zipCode,
            formattedAddress: this.formattedAddress,
            latitude: this.lat,
            longitude: this.long,
          };
        }
      });

      if (!hasFoundPostalCode) {
        searchResByLatLong = await this.getZipCodeByLatLng(place);
        if (searchResByLatLong)
          this.selectedLocationData(searchResByLatLong);
      } else {
        this.selectedLocationData(location)
      }
    } else {
      this.zipCodeError = true;
    }
  }

  selectedLocationData(location: SearchLocation): void {
    this.hasLocationSelected = true;
    this.emitSelectedAddress.emit(location);
  }

  async getZipCodeByLatLng(place: any) {
    let hasZipCodeFound = false;
    let location = {} as SearchLocation;
    const geoCoder = new google.maps.Geocoder();
    return await new Promise((resolve) => {
      const lat = place.geometry.location.lat();
      const lng = place.geometry.location.lng();
      const latlng = new google.maps.LatLng(lat, lng);
      geoCoder.geocode({ location: latlng }, (res: any, status: any) => {
        if (status == google.maps.GeocoderStatus.OK) {
          if (res[0]) {
            for (const element of res[0].address_components) {
              if (element.types[0] == 'postal_code') {
                this.zipCode = element.long_name;
                this.formattedAddress = place.formatted_address;
                this.lat = place.geometry.location.lat();
                this.long = place.geometry.location.lng();
                this.zipCodeError = false;
                hasZipCodeFound = true;
                location = {
                  zipCode: this.zipCode,
                  formattedAddress: this.formattedAddress,
                  latitude: this.lat,
                  longitude: this.long,
                };
                resolve(location);
              }
            }
            if (!hasZipCodeFound) {
              this.zipCodeError = true;
            }
          }
        } else {
          this.zipCodeError = true;
        }
      });
    })
  }


  async setZipCode() {
    let hasZipCodeFound = false;
    const geoCoder = new google.maps.Geocoder();
    let hasFoundPostalCode = false;
    let location = {} as SearchLocation;
    return await new Promise((resolve) => {
      geoCoder.geocode({ address: this.form.controls['formattedAddress'].value }, (results: string | any[]) => {
        if (results?.length > 0) {
          results[0].address_components.forEach((element: any) => {
            if (element.types.find((t: string) => t == 'postal_code')) {
              this.zipCode = element.long_name;
              this.formattedAddress = results[0].formatted_address;
              this.lat = results[0].geometry.location.lat();
              this.long = results[0].geometry.location.lng();
              this.zipCodeError = false;
              hasZipCodeFound = true;
              hasFoundPostalCode = true;
            }
          });
          if (!hasFoundPostalCode) {
            const lat = results[0].geometry.location.lat();
            const lng = results[0].geometry.location.lng();
            const latlng = new google.maps.LatLng(lat, lng);
            let placeObj = null;
            geoCoder.geocode({ location: latlng }, (res: any, status: any) => {
              if (status == google.maps.GeocoderStatus.OK) {
                if (res[0]) {
                  const findPostalObj = res.find((x: any) => x.types[0] == 'postal_code');
                  placeObj = findPostalObj || res[0];
                  for (const element of placeObj.address_components) {
                    if (element.types[0] == 'postal_code') {
                      this.zipCode = element.long_name;
                      this.formattedAddress = placeObj.formatted_address;
                      this.lat = placeObj.geometry.location.lat();
                      this.long = placeObj.geometry.location.lng();
                      this.zipCodeError = false;
                      hasZipCodeFound = true;
                      location = {
                        zipCode: this.zipCode,
                        formattedAddress: this.formattedAddress,
                        latitude: this.lat,
                        longitude: this.long,
                      };
                      this.form.patchValue({
                        "formattedAddress": results[0].formatted_address
                      });
                      resolve(location);
                    }
                  }
                  if (!hasZipCodeFound) {
                    this.zipCodeError = true;
                  }
                }
              } else {
                this.zipCodeError = true;
              }
            });
          } else {
            location = {
              zipCode: this.zipCode,
              formattedAddress: this.formattedAddress,
              latitude: this.lat,
              longitude: this.long,
            };
            this.form.patchValue({
              "formattedAddress": results[0].formatted_address
            });
            resolve(location);
          }
        } else {
          this.zipCodeError = true;
        }
      });
    });
  }

  onFocus(num: number): void {
    this.focusedInput = num;
  }

  onSelection(num: number): void {
    this.searchService.setShowSearch(num);
  }

  onSelectDate(event: any): void {
    if (event) {
      this.searchModel.date = {} as SearchDate;
      this.searchModel.date.preferredDate = event.date;
      this.searchModel.date.deviation = event.dateDiff || 0;
      this.form.get('date')?.patchValue(format(new Date(event.date), DEFAULT_DATE_MONTH_DAY_YEAR));
      this.form.get('diff')?.patchValue(event.dateDiff);
      this.selectedDate = new Date(event.date);
      this.onCalendarDropdownClose();
      setTimeout(() => {
        this.onFocus(3);
        this.onGuestDropdownOpen();
      }, 500);
    }
  }

  onCalendarDropdownOpen(): void {
    this.isCalendarDropdownVisible = true;
  }

  onCalendarDropdownClose(): void {
    this.isCalendarDropdownVisible = false;
  }

  onGuestDropdownOpen(): void {
    this.isGuestDropdownVisible = true;
  }

  onGuestDropdownClose(): void {
    this.isGuestDropdownVisible = false;
  }

  onGuestChange(num: number): void {
    this.searchModel.portion = num;
    this.form.get('guest')?.patchValue(num);
  }

  private isHomePage(url: string): boolean {
    return url == '/';
  }

  private isGoogleLibExists(): boolean {
    return !(!google || !google.maps || !google.maps.places);
  }
}
