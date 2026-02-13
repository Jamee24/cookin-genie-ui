import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, HostBinding, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { Store } from '@ngrx/store';
import { Subscription, finalize } from 'rxjs';
import { CookieService } from 'ngx-cookie-service';

import { ButtonModule } from '@cookingenie/button';
import { IconsComponent } from '@cookingenie/icons';
import { ToastrService } from '@cookingenie/toastr';
import { UiDialogModule } from '@cookingenie/dialog';
import { AvatarComponent } from '@cookingenie/avatar';
import { CalendarComponent } from '@cookingenie/calendar';
import { TagClickEvent, ToggleTagComponent } from '@cookingenie/tag';
import { SkeletonLoaderComponent } from '@cookingenie/skeleton-loader';
import {
  getCart,
  selectCartGenieInfo,
  selectSearchInfo,
  setSearchDateAndTime,
  setSearchZipCode,
  updateCartSlot,
} from '@cookingenie/data-store';
import {
  CalendarAvailability,
  GenieAvailabilityPayload,
  ChefsService,
  OverlayType,
  TimeSlot,
  OverlayInfo,
  Search,
  GoogleSearchModel,
  OverlayService,
  GenieBasicInfo,
  EMPTY_GUID,
  ApiResponse,
  SessionStorageService,
  LocalStorageService,
  HomeService,
  Cart,
  CartService,
  GenieTimeSlotsPayload,
  DEFAULT_DATE_MONTH_DAY_YEAR,
  IOrderListItem,
  getFormattedGenieName,
  lsSearch,
  CartItemType,
  SharedService,
  TokenService,
} from '@cookingenie/utility';
import { SearchInputComponent } from '@cookingenie/forms';

import { CartHanderService } from '../shared/services/cart-hander.service';
import { format } from 'date-fns';
import { Router } from '@angular/router';

@Component({
  selector: 'cg-location-date-overlay',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    UiDialogModule,
    CalendarComponent,
    ButtonModule,
    IconsComponent,
    AvatarComponent,
    SkeletonLoaderComponent,
    ToggleTagComponent,
    SearchInputComponent,
  ],
  templateUrl: './location-date-overlay.component.html',
  styleUrls: ['./location-date-overlay.component.scss'],
})
export class LocationDateOverlayComponent implements OnInit {
  @HostBinding('class') private twClasses = 'tw-block';

  isDateNeeded = false;
  isLocationNeeded = false;
  isSwapGenie = false;
  isCheckingCoverage = false;
  isGenieOutOfCoverage = false;
  isCheckoutFlow = false;
  isReorderFlow = false;
  selectedDate: Date | null = null;

  orderHistoryItem: IOrderListItem | null = null;
  cart: Cart | null = null;
  overlayInfo!: OverlayInfo;
  searchInfo!: Search;
  cartGenieInfo: GenieBasicInfo | null = null;
  swapGenieInfo: GenieBasicInfo | null = null;

  dateTimeForm = new FormGroup({
    date: new FormControl('', Validators.required),
    time: new FormControl('', Validators.required),
  });
  locationCtrl: FormControl = new FormControl();
  selectedAddress = '';
  availableDates: CalendarAvailability[] = [];
  isTimeSlotsLoading = false;
  timeSlots: TimeSlot[] = [];
  sub$ = new Subscription();
  public cartItemType = CartItemType;
  public selectedCalendarDate = new Date();
  public isInIframe = false;
  public saveDateLoading = false;
  private overlayStateType!: OverlayType;

  constructor(
    private store: Store,
    private cdRef: ChangeDetectorRef,
    private cartService: CartService,
    private homeService: HomeService,
    private chefService: ChefsService,
    private cookieService: CookieService,
    private toasterService: ToastrService,
    private overlayService: OverlayService,
    private sessionStorage: SessionStorageService,
    private cartHandlerService: CartHanderService,
    private localStorageService: LocalStorageService,
    private router: Router,
    private sharedService: SharedService,
    private tokenService: TokenService,
  ) { }

  ngOnInit(): void {
    this.sub$.add(
      this.sharedService.getDetectIframe$.subscribe(res => this.isInIframe = res)
    );
    this.sub$.add(
      this.overlayService.infoOverlayStream.subscribe({
        next: (event) => {
          this.overlayInfo = event.data;
          const state = event.data;
          this.overlayStateType = event.type;
          if (event.type === OverlayType.SEARCH_INFO) {
            if (!state || !state.selectedDate || !state.selectedTime || state.item.genieId !== this.cartGenieInfo?.genieId) {
              this.timeSlots = [];
              const monthStartDate = this.covertDateToYYYMMDD(this.selectedCalendarDate);
              const payload: GenieAvailabilityPayload = {
                genieId: state.item.genieId,
                portionSize: state.item.portionSize,
                serviceStylePortion: state.item.portionSize,
                serviceStyleId: null,
                selectedDate: {
                  startDate: monthStartDate,
                  duration: 31
                },
                itemType: state.item.itemType,
              };

              this.chefService.getGenieAvailability(payload).subscribe({
                next: (availableDates) => {
                  this.availableDates = availableDates;
                  this.dateTimeForm = new FormGroup({
                    date: new FormControl('', Validators.required),
                    time: new FormControl('', Validators.required),
                  });

                  if (state.selectedDate) {
                    const _date = state.selectedDate.substring(0, 10);
                    const splitDate = _date.split('-');
                    const day = new Date(Number(splitDate[0]), Number(splitDate[1]) - 1, Number(splitDate[2]), 0, 0, 0);
                    const match = this.availableDates.find(d => new Date(d.date).getTime() === day.getTime())
                    const hasMatch = !!match;
                    if (hasMatch) {
                      this.selectedDate = day;
                      this.dateTimeForm.setValue({
                        date: state.selectedDate,
                        time: state.selectedTime ? state.selectedTime : ''
                      });
                      this.loadTimeSlots(state.selectedDate);
                    }
                  }
                  this.isDateNeeded = true;
                },
              });
            }

            if (
              !state ||
              !state.zipCode ||
              (this.cart && state.item.genieId !== this.cartGenieInfo?.genieId)
            ) {
              this.isLocationNeeded = true;
              this.locationCtrl = new FormControl(null, Validators.required);
            } else if (!this.cart && state.zipCode) {
              this.selectedAddress = state.address || '';
              this.locationCtrl.setValue(state.zipCode);
              this.checkGenieCoverage(true);
            }
          } else if (event.type === OverlayType.SWAP_GENIE) {
            this.swapGenieInfo = {
              genieId: this.overlayInfo.genieId ? this.overlayInfo.genieId : this.overlayInfo.item.genieId,
              genieName: this.overlayInfo.item.genieName || '',
              genieImagePath: this.overlayInfo.item.genieImagePath || '',
            };
            this.isSwapGenie = true;
          } else if (event.type === OverlayType.TAKE_CART_SLOT) {
            this.isCheckoutFlow = true;
            this.cart = event.data.cart || null;
            if (!this.cart) {
              return;
            }
            this.timeSlots = [];

            const payload: GenieAvailabilityPayload = {
              genieId: this.cart.genieId,
              portionSize: this.getMaxPortionInCart(this.cart),
              serviceStylePortion: this.getMaxPortionInCart(this.cart),
              serviceStyleId: null,
              itemType: state.item.itemType,
            };

            this.chefService.getGenieAvailability(payload).subscribe({
              next: (availableDates) => {
                this.availableDates = availableDates;
                this.dateTimeForm = new FormGroup({
                  date: new FormControl('', Validators.required),
                  time: new FormControl('', Validators.required),
                });
                if (state.selectedDate) {
                  // this.selectedDate = new Date(state.selectedDate);
                  const _date = state.selectedDate.substring(0, 10);
                  const splitDate = _date.split('-');
                  this.selectedDate = new Date(Number(splitDate[0]), Number(splitDate[1]) - 1, Number(splitDate[2]), 0, 0, 0);
                  this.dateTimeForm.setValue({
                    date: state.selectedDate,
                    time: state.selectedTime ? state.selectedTime : ''
                  });
                  this.loadTimeSlots(state.selectedDate);
                }
                this.isDateNeeded = true;
              },
            });
          } else if (event.type === OverlayType.TAKE_REORDER_SLOT) {
            this.timeSlots = [];
            this.isReorderFlow = true;
            this.orderHistoryItem = event.data.orderData || null;
            if (!this.orderHistoryItem) {
              return
            }
            const payload: GenieAvailabilityPayload = {
              genieId: this.orderHistoryItem.genieId,
              portionSize: this.orderHistoryItem.portionSize,
              serviceStylePortion: this.orderHistoryItem.serviceStylePortion ? this.orderHistoryItem.serviceStylePortion : 0,
              serviceStyleId: this.orderHistoryItem.serviceStyleId ? this.orderHistoryItem.serviceStyleId : EMPTY_GUID,
              itemType: this.getOrderItemType(this.orderHistoryItem),
            };

            this.chefService.getGenieAvailability(payload).subscribe({
              next: (availableDates) => {
                this.availableDates = availableDates;
                this.dateTimeForm = new FormGroup({
                  date: new FormControl('', Validators.required),
                  time: new FormControl('', Validators.required),
                });
                if (state.selectedDate) {
                  // this.selectedDate = new Date(state.selectedDate);
                  const _date = state.selectedDate.substring(0, 10);
                  const splitDate = _date.split('-');
                  this.selectedDate = new Date(Number(splitDate[0]), Number(splitDate[1]) - 1, Number(splitDate[2]), 0, 0, 0);
                  this.dateTimeForm.setValue({
                    date: state.selectedDate,
                    time: state.selectedTime ? state.selectedTime : ''
                  });
                  this.loadTimeSlots(state.selectedDate);
                }
                this.isDateNeeded = true;
              },
            });
          } else if (event.type === OverlayType.VALIDATE_LOCATION) {
            if (
              !state ||
              !state.zipCode ||
              (this.cart && state.item.genieId !== this.cartGenieInfo?.genieId)
            ) {
              this.isLocationNeeded = true;
              this.locationCtrl = new FormControl(null, Validators.required);
            } else if (!this.cart && state.zipCode) {
              this.selectedAddress = state.address || '';
              this.locationCtrl.setValue(state.zipCode);
              this.checkGenieCoverage(true);
            }
          }
        },
      })
    );

    this.sub$.add(
      this.store.select(selectSearchInfo).subscribe({
        next: (search) => (this.searchInfo = search),
      })
    );

    this.sub$.add(
      this.store.select(selectCartGenieInfo).subscribe({
        next: (cartGenie) => (this.cartGenieInfo = cartGenie),
      })
    );
  }

  onDateSelection(data: any): void {
    this.dateTimeForm.reset();
    const dateCtrl = this.dateTimeForm.get('date');
    if (dateCtrl) {
      dateCtrl.setValue(data.date);
    }
    this.loadTimeSlots(data.date);
  }

  dialogClosed(): void {
    this.isDateNeeded = false;
    this.isLocationNeeded = false;
    this.isGenieOutOfCoverage = false;
    this.isCheckingCoverage = false;
    this.isSwapGenie = false;
    this.locationCtrl.reset();
    this.dateTimeForm.reset();
  }

  saveLocation(zipCode: string, address: string): void {
    this.isLocationNeeded = false;
    // if (!this.isInIframe) {
    this.store.dispatch(setSearchZipCode({ zipCode, address }));
    // }
    if (!this.isDateNeeded && !this.overlayInfo.isCustomizeChefSpecial) {
      this.cartHandlerService.addToCart(
        this.overlayInfo.item,
        this.searchInfo,
        this.overlayInfo.fromChefDetail
      );
    }
  }

  checkGenieCoverage(withoutDialog?: boolean): void {
    const zipCode = this.locationCtrl.value;
    const genieId = this.overlayInfo.genieId ? this.overlayInfo.genieId : this.overlayInfo.item.genieId;
    this.isCheckingCoverage = true;

    this.chefService.checkGenieCoverageArea(genieId, zipCode)
      .pipe(finalize(() => this.isCheckingCoverage = false))
      .subscribe({
        next: (res: ApiResponse<boolean>) => {
          if (res && res.data) {
            this.isGenieOutOfCoverage = false;
            this.saveLocation(zipCode, this.selectedAddress);
          } else {
            this.locationCtrl.reset();
            this.isGenieOutOfCoverage = true;
            if (withoutDialog) {
              this.isLocationNeeded = true;
              this.isGenieOutOfCoverage = false;
            }
          }
        },
      });
  }

  onSearchData(data: GoogleSearchModel) {
    if (data.zipCode) {
      this.isGenieOutOfCoverage = false;
      this.locationCtrl.setValue(data.zipCode);
      this.setHubSpotZipCode(data.zipCode);
      this.selectedAddress = data.formattedAddress;
      this.cdRef.detectChanges();
    }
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
    //const email = this.localStorageService.getDataWithoutEncrypt("HubspotUserCreated") || '';
    // if (this.localStorageService.getDataWithoutEncrypt("HubspotUserCreated") != null) {
     
    // }
  }

  saveDate(): void {
    this.saveDateLoading = true;
    const { date, time } = this.dateTimeForm.value;

    if (date && time) {

      this.store.dispatch(
        setSearchDateAndTime({
          date,
          time
        })
      );
      this.store.dispatch(updateCartSlot({
        date,
        time: time
      }));

      if (this.overlayInfo.isCustomizeChefSpecial) {
        this.saveDateLoading = false;
        this.isDateNeeded = false;
        this.isLocationNeeded = false;
        this.sessionStorage.saveDataWithoutEncrypt(lsSearch, JSON.stringify(this.searchInfo));
        const obj = {
          comboId: this.overlayInfo.item.itemId,
          portion: this.overlayInfo.item.portionSize,
          price: this.overlayInfo.item.price,
        }
        this.overlayService.setCustomizeComboPricePortion(obj);
        this.router.navigate(['chef-special', this.overlayInfo.item.itemId]);
      } else if (this.overlayInfo.isSwapGenie) {
        this.swapGenieInfo = {
          genieId: this.overlayInfo.genieId ? this.overlayInfo.genieId : this.overlayInfo.item.genieId,
          genieName: this.overlayInfo.item.genieName || '',
          genieImagePath: this.overlayInfo.item.genieImagePath || '',
        };
        this.isSwapGenie = true;
        this.isDateNeeded = false;
        this.saveDateLoading = false;
      } else if (this.isCheckoutFlow && this.cart) {
        this.cartService.bookCartSlot({
          avaliablityDate: date,
          toTime: time,
          genieId: this.cart.genieId,
          cartId: this.cart.id,
          portionSize: this.getMaxPortionInCart(this.cart)
        }).subscribe({
          next: success => {
            if (success === 1) {
              this.toasterService.success(
                `You have selected ${time} on ${format(new Date(date), DEFAULT_DATE_MONTH_DAY_YEAR)}`,
                'Time slot chosen'
              );

              if (!this.overlayInfo.fromChefDetail) {
                this.store.dispatch(getCart({ cartId: this.cart?.id }));
              }

              this.isDateNeeded = false;
              this.saveDateLoading = false;
            } else {
              this.toasterService.error(
                `The selected slot is not available. Please select another slot.`,
                'Slot booking failed'
              );
              this.timeSlots.forEach(slot => slot.isSelected = false);
              this.saveDateLoading = false;
            }
          }, error: err => {
            this.toasterService.error(
              `The selected slot is not available. Please select another slot.`,
              'Slot booking failed'
            );
            this.timeSlots.forEach(slot => slot.isSelected = false);
            this.saveDateLoading = false;
          }
        });
      } else if (this.isReorderFlow && this.orderHistoryItem) {
        const payload = {
          date: date,
          time: time
        }
        this.overlayService.setReorderCartUpdate(payload);
        this.isDateNeeded = false;
        this.saveDateLoading = false;
        this.timeSlots.forEach(slot => slot.isSelected = false);
      } else {
        this.isDateNeeded = false;
        this.saveDateLoading = false;
        this.cartHandlerService.addToCart(
          this.overlayInfo.item,
          this.searchInfo,
          this.overlayInfo.fromChefDetail
        );
      }
    }
  }

  loadTimeSlots(date: string): void {
    this.isTimeSlotsLoading = true;

    let payload = {} as GenieTimeSlotsPayload;

    if (this.isCheckoutFlow && this.cart) {
      payload = {
        genieId: this.cart.genieId,
        portionSize: this.getMaxPortionInCart(this.cart),
        serviceStyleId: EMPTY_GUID,
        serviceStylePortion: this.getMaxPortionInCart(this.cart),
        scheduleDate: date,
        itemType: this.overlayInfo.item.itemType,
      }
    } else if (this.isReorderFlow && this.orderHistoryItem) {
      payload = {
        genieId: this.orderHistoryItem.genieId,
        portionSize: this.orderHistoryItem.portionSize,
        serviceStyleId: this.orderHistoryItem.serviceStyleId ? this.orderHistoryItem.serviceStyleId : EMPTY_GUID,
        serviceStylePortion: this.orderHistoryItem.serviceStylePortion ? this.orderHistoryItem.serviceStylePortion : 0,
        scheduleDate: date,
        itemType: this.getOrderItemType(this.orderHistoryItem),
      }
    } else {
      payload = {
        genieId: this.overlayInfo.genieId ? this.overlayInfo.genieId : this.overlayInfo.item.genieId,
        portionSize: this.overlayInfo.item.portionSize,
        serviceStyleId: EMPTY_GUID,
        serviceStylePortion: this.overlayInfo.item.portionSize,
        scheduleDate: date,
        itemType: this.overlayInfo.item.itemType,
      };
    }

    this.sub$.add(
      this.chefService
        .getGenieTimeSlots(payload)
        .subscribe({
          next: (timeSlots) => {
            this.timeSlots = timeSlots;
            this.isTimeSlotsLoading = false;
            if (this.overlayInfo && this.overlayInfo.selectedTime) {
              // const time = this.cart?.toTime;
              // if (time) {
              this.timeSlots.forEach((slot) => {
                slot.isSelected = slot.id === this.overlayInfo.selectedTime;
              });
              // }
            }
          },
        })
    );
  }

  onTimeSlotSelected(data: TagClickEvent): void {
    this.timeSlots.forEach((ts) => {
      ts.isSelected = ts.id === data.id;
    });
    const timeCtrl = this.dateTimeForm.get('time');
    if (timeCtrl) {
      timeCtrl.setValue(data.id.toString());
    }
  }

  stayWithChef(): void {
    // Todo: Do nothing
    this.isSwapGenie = false;
  }

  swapGenie(): void {

    this.sessionStorage.saveDataWithoutEncrypt('cartZipCode', this.locationCtrl.value);
    this.sessionStorage.saveDataWithoutEncrypt('cartAddress', this.selectedAddress);
    this.sessionStorage.saveDataWithoutEncrypt('cartDate', this.dateTimeForm.value.date);
    this.sessionStorage.saveDataWithoutEncrypt('cartTime', this.dateTimeForm.value.time);

    this.cartHandlerService.swapGenie(
      this.overlayInfo.item,
      this.overlayInfo.fromChefDetail,
      this.overlayInfo.isCustomizeChefSpecial ? 'checkout' : ''
    );
    this.isSwapGenie = false;
  }

  genieAvailabilities(state: OverlayInfo): void {
    this.timeSlots = [];
    const monthStartDate = this.covertDateToYYYMMDD(this.selectedCalendarDate);
    const payload: GenieAvailabilityPayload = {
      genieId: state.item.genieId,
      portionSize: state.item.portionSize,
      serviceStylePortion: state.item.portionSize,
      serviceStyleId: null,
      selectedDate: {
        startDate: monthStartDate,
        duration: 31
      },
      itemType: state.item.itemType,
    };
    if (this.overlayStateType === OverlayType.TAKE_REORDER_SLOT && state.orderData) {
      payload.genieId = state.orderData.genieId;
      payload.portionSize = state.orderData.portionSize;
      payload.serviceStylePortion = state.orderData.serviceStylePortion ? state.orderData.serviceStylePortion : 0;
      payload.serviceStyleId = state.orderData.serviceStyleId;
      payload.itemType = this.getOrderItemType(state.orderData);
    }

    this.chefService.getGenieAvailability(payload).subscribe({
      next: (availableDates) => {
        this.availableDates = availableDates;
        this.dateTimeForm = new FormGroup({
          date: new FormControl('', Validators.required),
          time: new FormControl('', Validators.required),
        });
        // if (state.selectedDate) {
        //   // this.selectedDate = new Date(state.selectedDate);
        //   const _date = state.selectedDate.substring(0, 10);
        //   const splitDate = _date.split('-');
        //   this.selectedDate = new Date(Number(splitDate[0]), Number(splitDate[1]) - 1, Number(splitDate[2]), 0, 0, 0);
        //   this.dateTimeForm.setValue({
        //     date: state.selectedDate,
        //     time: ''
        //   });
        //   this.loadTimeSlots(state.selectedDate);
        // }
        // this.isDateNeeded = true;
      },
    });
  }

  onCalendarMonthChange(event: Date): void {
    if (event) {
      const today = new Date();
      const isPreviousDate = event.setHours(0, 0, 0, 0) < today.setHours(0, 0, 0, 0);
      this.selectedCalendarDate = isPreviousDate ? today : event;
      this.genieAvailabilities(this.overlayInfo);
    }
  }

  covertDateToYYYMMDD(date: Date): string {
    const yearNumber = date.toLocaleString('default', { year: 'numeric' });
    const monthNumber = date.toLocaleString('default', { month: '2-digit' });;
    const dayNumber = date.toLocaleString('default', { day: '2-digit' });;
    return yearNumber + '-' + monthNumber + '-' + dayNumber;
  }

  private getMaxPortionInCart(cart: Cart) {
    let portion = 2;

    if (cart.basketDetails.length) {
      cart.basketDetails.forEach(item => {
        if (item.portionSize > portion) {
          portion = item.portionSize;
        }
      })

    } else if (cart.comboItemList.length) {
      cart.comboItemList.forEach(combo => {
        if (combo.portionSize > portion) {
          portion = combo.portionSize;
        }
      });
    }

    return portion;
  }

  private getOrderItemType(item: IOrderListItem): number {
    if (item.dishItemCount > 0) {
      return this.cartItemType.Dish;
    } else if (item.comboCount > 0) {
      return this.cartItemType.Combo
    } else if (item.mealPrepItemCount > 0) {
      return this.cartItemType.MealPrep
    } else {
      return this.cartItemType.Gift
    }
  }
}
