import { Component, ElementRef, Input, OnInit, Renderer2, ViewChild, OnDestroy, NgZone, Inject } from '@angular/core';
import { CommonModule, DOCUMENT } from '@angular/common';
import { SearchComponent } from '../search/search.component';
import { SearchService } from '../search.service';
import { Subject, takeUntil, timer } from 'rxjs';
import { format } from 'date-fns';
import { DEFAULT_DATE_MONTH_DAYOFMONTH_YEAR, DEFAULT_DATE_MONTH_DAY_YEAR, HomeService, LocalStorageService, Search, SearchDate, SearchLocation, SessionStorageService, TokenService, deepClone, lsSearch } from '@cookingenie/utility';
import { ButtonModule } from '@cookingenie/button';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { Store } from "@ngrx/store";
import { applySearch, clearSearch, initialSearchState, selectSearchInfo } from '@cookingenie/data-store';
import { CookieService } from 'ngx-cookie-service';
import { Router } from '@angular/router';
@Component({
  selector: 'cg-header-search',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule, SearchComponent, ButtonModule],
  templateUrl: './header-search.component.html',
  styleUrls: ['./header-search.component.scss'],
})
export class HeaderSearchComponent implements OnInit, OnDestroy {

  @ViewChild('searchFullContainer') searchFullContainer!: ElementRef;
  @ViewChild('searchComptactContainer') searchComptactContainer!: ElementRef;
  @ViewChild('cgSearchContainer') cgSearchContainer!: SearchComponent;

  @Input() searchType = 'compact';
  @Input() focusedInput = 0;
  @Input() hide = false;
  @Input() alwaysVisible = false;

  public isSearchVisible = false;
  public AddressForm!: FormGroup;
  public guestNumber = 2;
  public selectedDate = '';
  public zipCode = '';
  public searchModel = {} as Search;
  private ngUnsubscribe$ = new Subject();

  constructor(
    private searchService: SearchService,
    private renderer: Renderer2,
    private fb: FormBuilder,
    private store$: Store,
    private sessionStorageService: SessionStorageService,
    private localStorageService: LocalStorageService,
    private cookieService: CookieService,
    private homeService: HomeService,
    private zone: NgZone,
    private router: Router,
    private tokenService: TokenService,
    @Inject(DOCUMENT) private document: Document
  ) {
    this.searchModel.portion = this.guestNumber;
  }

  ngOnInit(): void {
    this.initAddressFrom();
    this.searchService.getShowSearch()
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe(res => {
        this.focusedInput = res;
        this.expendFullSearch(res);
      });

    this.searchService.getCloseSearch()
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe(res => {
        if (res) {
          this.focusedInput = 0;
          this.collapsFullSearch();
        }
      });

    this.store$.select(selectSearchInfo)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe({
        next: search => {
          const searchData = Object.assign({}, search)
          this.searchModel = searchData;
          if (this.searchModel) {
            // if (this.searchModel.location && this.searchModel.location.zipCode) {
            //   this.zipCode = this.searchModel.location.zipCode;
            //   this.AddressForm.get('searchAddress')?.patchValue(this.searchModel.location.formattedAddress);
            //   this.AddressForm.get('formattedAddress')?.patchValue(this.searchModel.location.formattedAddress);
            // }
            // if (this.searchModel.date && this.searchModel.date.preferredDate) {
            //   const _date = this.searchModel.date.preferredDate.substring(0, 10);
            //   const splitDate = _date.split('-');
            //   this.selectedDate = this.searchModel.date.preferredDate;
            //   this.AddressForm.get('date')?.patchValue(format(new Date(Number(splitDate[0]), Number(splitDate[1]) - 1, Number(splitDate[2]), 0, 0, 0), DEFAULT_DATE_MONTH_DAY_YEAR));
            // }
            // if (this.searchModel.portion) {
            //   this.guestNumber = this.searchModel.portion;
            //   this.AddressForm.get('guest')?.patchValue(this.searchModel.portion);
            // }
            this.zipCode = this.searchModel.location.zipCode;
            this.AddressForm.get('searchAddress')?.patchValue(this.searchModel.location.formattedAddress);
            this.AddressForm.get('formattedAddress')?.patchValue(this.searchModel.location.formattedAddress);
            this.guestNumber = this.searchModel.portion ? this.searchModel.portion : 2;
            this.AddressForm.get('guest')?.patchValue(this.searchModel.portion);
            if (this.searchModel.date && this.searchModel.date.preferredDate) {
              const _date = this.searchModel.date.preferredDate.substring(0, 10);
              const splitDate = _date.split('-');
              this.selectedDate = this.searchModel.date.preferredDate;
              this.AddressForm.get('date')?.patchValue(format(new Date(Number(splitDate[0]), Number(splitDate[1]) - 1, Number(splitDate[2]), 0, 0, 0), DEFAULT_DATE_MONTH_DAY_YEAR));
            } else {
              this.selectedDate = '';
              this.AddressForm.get('date')?.patchValue('');
            }
            if (!this.zipCode && !this.selectedDate) {
              this.sessionStorageService.removeData(lsSearch);
              this.AddressForm.reset();
              this.searchService.setCloseSearch(true);
            }
          }
        }
      });
  }

  initAddressFrom(): void {
    this.AddressForm = this.fb.group({
      searchAddress: ['', Validators.required],
      zipCode: [''],
      formattedAddress: [''],
      latitude: [''],
      longitude: [''],
      date: [''],
      diff: [0],
      guest: [this.searchModel.portion],
    });
  }

  expendFullSearch(input: number): void {
    this.isSearchVisible = true;
    timer(0).subscribe(() => {
      if (this.searchFullContainer) {
        this.renderer.addClass(this.searchFullContainer.nativeElement, 'opened');
      }
      if (this.searchComptactContainer) {
        this.renderer.addClass(this.searchComptactContainer.nativeElement, 'closed');
      }
    });
    timer(300).subscribe(() => {
      if (this.cgSearchContainer) {
        if (input === 2) {
          this.cgSearchContainer.onCalendarDropdownOpen();
        }
        if (input === 3) {
          this.cgSearchContainer.onGuestDropdownOpen();
        }
      }
      this.document.body.classList.add('tw-overflow-hidden');
    });
  }

  collapsFullSearch(): void {
    if (this.cgSearchContainer) {
      if (this.focusedInput === 2) {
        this.cgSearchContainer.onCalendarDropdownOpen();
      }
    }
    if (this.searchFullContainer) {
      this.renderer.removeClass(this.searchFullContainer.nativeElement, 'opened');
    }
    if (this.searchComptactContainer) {
      this.renderer.removeClass(this.searchComptactContainer.nativeElement, 'closed');
    }
    timer(300).subscribe(() => {
      this.isSearchVisible = false;
      this.document.body.classList.remove('tw-overflow-hidden');
      //this.document.querySelectorAll('.pac-container').forEach(e => e.remove());
    });
  }

  onSelectDateCalender(event: SearchDate): void {
    if (!event || !event.preferredDate) {
      return;
    }
    const _date = new Date(event.preferredDate);
    if (_date.getMilliseconds() < Date.now()) {
      return;
    }
    this.AddressForm.get('date')?.patchValue(format(_date, DEFAULT_DATE_MONTH_DAYOFMONTH_YEAR));
    this.AddressForm.get('diff')?.patchValue(event.deviation || 0);
    this.selectedDate = this.AddressForm.get('date')?.value;
  }

  onGuestChange(num: number): void {
    if (num) {
      this.guestNumber = num;
      this.AddressForm.get('guest')?.patchValue(num);
    }
  }

  onSelectAddress(location: SearchLocation): void {
    this.AddressForm.get('zipCode')?.patchValue(location.zipCode);
    this.AddressForm.get('formattedAddress')?.patchValue(location.formattedAddress);
    this.AddressForm.get('latitude')?.patchValue(location.latitude);
    this.AddressForm.get('longitude')?.patchValue(location.longitude);
  }

  onApplySearch(isHomePage: boolean, isShareable?: boolean): void {
    const zipCode = this.AddressForm.get('zipCode')?.value;
    if (!this.searchModel.date.preferredDate && !this.searchModel.location.zipCode && !zipCode) {
      this.searchService.setCloseSearch(true);
      return
    }
    const addressModel: SearchLocation = {
      zipCode: this.AddressForm.get('zipCode')?.value,
      formattedAddress: this.AddressForm.get('formattedAddress')?.value,
      latitude: this.AddressForm.get('latitude')?.value,
      longitude: this.AddressForm.get('longitude')?.value,
    }
    let dateModel = deepClone(initialSearchState.searchInfo.date);
    if (this.AddressForm.get('date')?.value) {
      dateModel = {
        preferredDate: this.AddressForm.get('date')?.value ? format(new Date(this.AddressForm.get('date')?.value), 'yyyy-LL-dd') : '',
        deviation: this.AddressForm.get('diff')?.value || 0
      }
      this.selectedDate = format(new Date(this.AddressForm.get('date')?.value.toString()), "dd MMM");
    }
    const searchInfo: Search = {
      location: addressModel,
      date: dateModel,
      portion: this.AddressForm.get('guest')?.value,
    }
    this.zipCode = addressModel.zipCode;
    this.guestNumber = this.AddressForm.get('guest')?.value || 2;
    this.searchModel = searchInfo;
    if (this.zipCode) {
      this.zone.run(() => {
        this.setHubSpotZipCode(this.zipCode);
      });
    }

    // if (this.router.url === '/explore/chef' || this.router.url === '/explore/menu') {
    //   isHomePage = false
    // } else {
    //   isHomePage = true
    // }

    if (this.router.url === '/') {
      isShareable = true
    }

    this.searchService.setCloseSearch(true);
    this.sessionStorageService.saveDataWithoutEncrypt(lsSearch, JSON.stringify(searchInfo));
    this.store$.dispatch(applySearch({ searchInfo, isHomePage }));
  }

  onClearSearch(isHomePage: boolean): void {
    this.searchModel = deepClone(initialSearchState.searchInfo);
    this.zipCode = '';
    this.guestNumber = 2;
    this.selectedDate = '';
    // if (this.router.url.includes('/explore/menu')) {
    //   isHomePage = false
    // } else {
    //   isHomePage = true
    // }
    this.sessionStorageService.removeData(lsSearch);
    this.AddressForm.reset();
    this.searchService.setCloseSearch(true);
    this.store$.dispatch(clearSearch({ isHomePage }));
  }

  setHubSpotZipCode(zipcode: any) {
    const details = this.tokenService.getLoggedInDetail();
    let email='';
    if (details) {
      const data = JSON.parse(details);
      email = data.email;
      const model = {
        zipCode: zipcode,
        email: email
      };
      this.homeService.HubSpotPhaseSecond(model).subscribe(() => {/*EMPTY*/ });
    }
    // const email = this.localStorageService.getDataWithoutEncrypt("HubspotUserCreated") || '';
    // if (this.localStorageService.getDataWithoutEncrypt("HubspotUserCreated") != null) {
    //   const model = {
    //     zipCode: zipcode,
    //     email: email
    //   };
    //   this.homeService.HubSpotPhaseSecond(model).subscribe(() => {/*EMPTY*/ });
    // }
  }

  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }
}
