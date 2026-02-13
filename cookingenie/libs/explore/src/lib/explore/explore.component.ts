import { Component, OnDestroy, OnInit, ViewEncapsulation } from '@angular/core';
import { Store } from '@ngrx/store';
import {
  selectAllChefs,
  loadChefs,
  initFilters,
  selectFilterState,
  initialFiltersState,
  updateFiltersByCategory,
  clearFiltersByCategory,
  selectChefsLoaded,
  selectAllMenu,
  initMenu,
  selectMenuLoaded,
  initSpecials,
  selectAllSpecials,
  selectSpecialsLoaded,
  selectSelectedFilters,
  selectChefRecords,
  selectMenuRecords,
  selectChefNextAvailability,
  selectMenuNextAvailability,
  selectSearchInfo,
  applySearch,
  clearSearch,
  setFiltersLoading,
  cancelMenu,
  setSelectedFilters,
  selectUserId,
  selectUserData,
  UserEntity,
} from '@cookingenie/data-store';
import { Observable, Subscription } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';
import { FilterChangeEvent } from '@cookingenie/card';
import {
  CG_REGEX,
  Chef,
  ChefAvailability,
  ChefSpecial,
  ChefsService,
  DEFAULT_DATE_YEAR_MONTH_DAYS,
  DataModel,
  EMPTY_GUID,
  FiltersState,
  LocalStorageService,
  Menu,
  MetaService,
  Search,
  SearchDate,
  SharedService,
  TokenService,
  deepClone,
} from '@cookingenie/utility';
import { format } from 'date-fns';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ContactFormData, ContactUsService } from '@cookingenie/contact-us';
import { ToastrService } from '@cookingenie/toastr';
import { environment as env } from '@env/environment';

@Component({
  selector: 'cg-explore',
  templateUrl: './explore.component.html',
  styleUrls: ['./explore.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class ExploreComponent implements OnInit, OnDestroy {
  chefs$!: Observable<Chef[]>;
  menu$!: Observable<Menu[]>;
  chefSpecials$!: Observable<ChefSpecial[]>;
  isChefSpecialsLoaded$!: Observable<boolean>;
  isLoaded$!: Observable<boolean>;
  records$!: Observable<number>;
  nextAvailability$!: Observable<ChefAvailability[]>;
  wonderfullChefs$!: Observable<DataModel<Chef>>;
  filterState: FiltersState = initialFiltersState;
  userId = EMPTY_GUID;
  isMenu!: boolean;
  searchInfo!: Search;
  cartId = '';
  showCombo = false;
  showNewExploreChef = false;
  public userDetail!: UserEntity;
  public contactUsform = new FormGroup({
    name: new FormControl('', Validators.required),
    email: new FormControl('', [Validators.required, Validators.pattern(CG_REGEX.email)]),
    phone: new FormControl('', [
      Validators.required,
      Validators.pattern(/^\d{10}$/)
    ]),
    zipcode: new FormControl('', [
      Validators.required,
    ]),
    description: new FormControl(''),
    enquiryType: new FormControl(11),
  });
  get control() {
    return this.contactUsform.controls;
  }
  public isInIframe = false;
  sub$ = new Subscription();

  constructor(
    private readonly store: Store,
    private readonly chefService: ChefsService,
    private readonly activatedRoute: ActivatedRoute,
    private readonly localStorageService: LocalStorageService,
    private readonly contactUsService: ContactUsService,
    private readonly toasterService: ToastrService,
    private readonly tokenService: TokenService,
    private readonly store$: Store,
    private readonly metaService: MetaService,
    private readonly sharedService: SharedService,
  ) {
    this.showNewExploreChef = env.features.showNewExploreChef;
    this.sub$.add(
      this.sharedService.getDetectIframe$.subscribe(res => this.isInIframe = res)
    );
  }

  ngOnInit(): void {
    this.sub$.add(
      this.store.select(selectUserId).subscribe({
        next: userId => {
          this.userId = userId;
        }
      })
    );

    this.activatedRoute.queryParams.subscribe((params) => {
      if (params) {
        const selectedDate = {} as SearchDate;
        const { zipCode, date, diff } = params;
        if (zipCode || date) {
          if (date) {
            selectedDate.preferredDate = date;
            selectedDate.deviation = diff ? diff : 0;
          }
          const postalCodes = zipCode.split('_');
          this.store.dispatch(setSelectedFilters({
            selectedFilters: {
              ...initialFiltersState.selectedFilters,
              zipCodes: postalCodes,
              selectedDate: date ? selectedDate : null,
              userId: this.tokenService.getUserId() ? this.tokenService.getUserId() : this.userId,
            }
          }));
        }
      }
    });
    this.isMenu = this.activatedRoute.snapshot.data['isMenu'];

    if (this.isMenu) {
      this.showCombo = true;
    } else {
      this.showCombo = env.features.showComboOnExploreChef;
    }

    this.sub$.add(
      this.store.select(selectFilterState).subscribe({
        next: (state) => {
          if (state && state.filters.length) {
            const clonedFilters = deepClone(state);
            if (!this.isMenu) {
              clonedFilters.filters = state.filters.filter(
                (f) => f.id !== 'genieId'
              );
            }
            this.filterState = clonedFilters;
            this.contactUsform.patchValue({
              zipcode: this.filterState.selectedFilters.zipCodes ? this.filterState.selectedFilters.zipCodes[0] : '',
            })
          }
        },
      })
    );

    this.sub$.add(
      this.store.select(selectSelectedFilters).subscribe({
        next: (selectedFilters) => {
          const action = this.isMenu ? initMenu : loadChefs;
          this.cartId = this.localStorageService.getDataWithoutEncrypt('cartId') || '';
          this.store.dispatch(setFiltersLoading());
          this.store.dispatch(
            initFilters({
              selectedFilters,
            })
          );

          if (this.showCombo) {
            this.store.dispatch(
              initSpecials({
                filters: selectedFilters,
                cartId: this.cartId,
              })
            );
          }

          this.store.dispatch(
            action({
              filters: selectedFilters,
              cartId: this.cartId,
            })
          );
        },
      })
    );

    this.store$.select(selectUserData).subscribe({
      next: user => {
        if (user) {
          this.userDetail = user;
          this.contactUsform.patchValue({
            email: this.userDetail.email,
            name: this.userDetail.lastName ? this.userDetail.firstName + " " + this.userDetail.lastName : this.userDetail.firstName,
            phone: this.userDetail.phone,

          });
        }
      }
    });

    this.chefSpecials$ = this.store.select(selectAllSpecials);
    this.isChefSpecialsLoaded$ = this.store.select(selectSpecialsLoaded);
    this.wonderfullChefs$ = this.chefService.getChefs(initialFiltersState.selectedFilters);
    this.sub$.add(
      this.store.select(selectSearchInfo).subscribe({
        next: (search) => (this.searchInfo = search),
      })
    );

    if (this.isMenu) {
      this.records$ = this.store.select(selectMenuRecords);
      this.menu$ = this.store.select(selectAllMenu);
      this.isLoaded$ = this.store.select(selectMenuLoaded);
      this.nextAvailability$ = this.store.select(selectMenuNextAvailability);
    } else {
      this.isLoaded$ = this.store.select(selectChefsLoaded);
      this.chefs$ = this.store.select(selectAllChefs);
      this.records$ = this.store.select(selectChefRecords);
      this.nextAvailability$ = this.store.select(selectChefNextAvailability);
    }
    this.metaService.createCanonicalURL();
  }

  changeSelectedDate(availability: string): void {
    this.store.dispatch(
      applySearch({
        searchInfo: {
          ...this.searchInfo,
          date: {
            preferredDate: format(
              new Date(availability),
              DEFAULT_DATE_YEAR_MONTH_DAYS
            ),
            deviation: 0,
          },
        },
        isHomePage: false,
      })
    );
  }

  clearSearchFilters(): void {
    this.store.dispatch(clearSearch({ isHomePage: false }));
    this.store.dispatch(setSelectedFilters({
      selectedFilters: {
        ...initialFiltersState.selectedFilters,
        userId: this.userId
      }
    }));
  }

  ngOnDestroy(): void {
    this.sub$.unsubscribe();
    this.store.dispatch(cancelMenu());
  }

  onFilterChnage(ev: FilterChangeEvent): void {
    this.store.dispatch(updateFiltersByCategory({ ...ev }));
  }

  onFilterClear(categoryId: string): void {
    this.store.dispatch(clearFiltersByCategory({ categoryId }));
  }

  submitContactForm(): void {
    if (this.contactUsform.valid) {
      const formValue = this.contactUsform.value as any as ContactFormData;
      this.contactUsService.postContactUsData(formValue).subscribe({
        next: () => {
          this.toasterService.success('Thanks for your enquiry.');
          this.contactUsform.reset();
          this.contactUsform.get('enquiryType')?.patchValue(11);
        },
        error: () => {
          this.toasterService.error(
            'Something went wrong. Please try again later.'
          );
        },
      });
    } else {
      this.contactUsform.markAllAsTouched();
    }
  }
}
