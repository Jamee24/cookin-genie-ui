import { Component, HostListener, Inject, OnDestroy, OnInit, PLATFORM_ID, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { bookCartSlot, deleteCartItem, selectCart, selectCartLoaded, selectSearchInfo, setSearchDateAndTime, updateCartItem, updateCartItemInstruction, updateCartSlot } from '@cookingenie/data-store';
import {
  CalendarAvailability, GenieAvailabilityPayload, ChefsService, DEFAULT_DATE_YEAR_MONTH_DAYS, Search, TimeSlot, CalendarSelectionModal, Cart, OverlayService, EMPTY_GUID, MenuService, ChefSpecialDetail, CustomizeSpecialEvent, SlideInOutAnimation, AddToCartItem, LocalStorageService, SessionStorageService, BookSlotPayload, OverlayType, CartItemType, MetaService, PagingModel, ChefSpecial, FilterCategory, Menu, GenieMenuType, MealPrep, getFormattedGenieName
} from '@cookingenie/utility';
import { Store } from '@ngrx/store';
import { format, startOfMonth } from 'date-fns';
import { Genie, GenieReview, GenieTagInfo } from '@cookingenie/utility';
import { Observable, Subject, Subscription, catchError, finalize, of, switchMap, takeUntil, map } from 'rxjs';
import { AddDishEvent, SummaryCartAction, SummaryCartActionEvent, SummaryServiceStyle } from '@cookingenie/card';
import { TagClickEvent } from '@cookingenie/tag';
import { Title, Meta } from '@angular/platform-browser';
import { DialogComponent } from '@cookingenie/dialog';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { animate, state, style, transition, trigger } from '@angular/animations';
import { environment as env } from '@env/environment';

@Component({
  selector: 'cg-chef-detail',
  templateUrl: './chef-detail.component.html',
  styleUrls: ['./chef-detail.component.scss'],
  animations: [
    SlideInOutAnimation,
    trigger('rotatedState', [
      state('up', style({ transform: 'rotate(0)' })),
      state('down', style({ transform: 'rotate(-180deg)' })),
      transition('down => up', animate('100ms ease-out')),
      transition('up => down', animate('100ms ease-in'))
    ])
  ]
})
export class ChefDetailComponent implements OnInit, OnDestroy {

  @ViewChild('DeleteConfirmationModal') DeleteConfirmationModal!: DialogComponent;
  public courseWithNoDish = '';
  chefId = '';
  genieName = '';
  cartId = '';
  comboId = '';
  comboPortion = 0;
  comboPrice = 0;
  coverImage: string[] = [];
  chefImage = './assets/images/default/placeholder2.jpg';
  fromMenu = false;
  readMore = false;
  emptyGuid = EMPTY_GUID;
  oldTitle = '';
  isGenieLoaded = false;
  isSpecialsLoaded = false;
  isMenuLoaded = false;
  isReviewLoaded = false;
  isAvailabilityLaoded = false;
  isTimeSlotsLoading = false;
  isWindowScrolled=false;
  genie: Genie | null = null;
  genieTagInfo: GenieTagInfo[] = [];
  specialsList: ChefSpecial[] = [];
  genieMenu: Menu[] = [];
  reviews: GenieReview[] = [];
  totalReviews = 0;
  reviewPageModel: PagingModel = { currentPage: 1, pageSize: 5, totalRecords: 0 };
  genieFilters: FilterCategory[] = [];
  genieOfferings: FilterCategory[] = [];
  comboPayload!: AddToCartItem;
  totalDishCount = 0;
  searchInfo!: Search;
  availableDates: CalendarAvailability[] = [];
  selectedDate: Date | null = null;
  selectedTime = '';
  timeSlots: TimeSlot[] = [];
  isCartGenie = false;
  isCartLoaded$: Observable<boolean> = of(false);
  cart: Cart | null = null;
  cartAddress = '';
  showChefSpecialDrawer = false;
  comboDetail: ChefSpecialDetail | null = null;
  serviceStyle: SummaryServiceStyle | null = null;
  isCalendarMonthChange = false;
  fetchGenieAvailabilitySubject = new Subject<void>();
  fetchGenieAvailabilityStream$ = this.fetchGenieAvailabilitySubject.asObservable();
  sub$ = new Subscription();
  public showFloatingFilter = false;
  public today = new Date();
  public selectedCalendarDate = new Date();
  public toggleAvailabilityCalendar = true;
  public genieMenuType = GenieMenuType;
  public activeTabType = GenieMenuType.COMBO_MENU;
  public mealPrepCollection: MealPrep[] = [];
  public isMealPrepLoaded = false;
  private ngUnsubscribe$ = new Subject();
  private isBrowser: boolean;

  constructor(
    private store: Store,
    private router: Router,
    private menuService: MenuService,
    private chefService: ChefsService,
    private route: ActivatedRoute,
    private overlayService: OverlayService,
    private localStorageService: LocalStorageService,
    private sessionStorageService: SessionStorageService,
    private title: Title,
    private meta: Meta,
    private metaService: MetaService,
    @Inject(DOCUMENT) private document: Document,
    @Inject(PLATFORM_ID) private platformId: object,
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }

  ngOnInit(): void {
    this.cartId = (this.localStorageService.getDataWithoutEncrypt('cartId') as string) || '';
    this.sub$.add(
      this.store.select(selectSearchInfo).subscribe({
        next: (search) => {
          this.searchInfo = search
          if (this.searchInfo.date) {
            if (this.searchInfo.date.preferredDate) {
              const dateString = this.searchInfo.date.preferredDate.includes('T') ? this.searchInfo.date.preferredDate.split('T') : '';
              const splitDate = dateString ? dateString[0].split('-') : this.searchInfo.date.preferredDate.split('-');
              this.selectedCalendarDate = startOfMonth(new Date(Number(splitDate[0]), Number(splitDate[1]) - 1, Number(splitDate[2]), 0, 0, 0));
            }
          }
        }
      })
    );
    this.route.params.subscribe({
      next: (params) => {
        this.genieName = params['genieName'];
        this.chefId = params['chefId'];
        this.comboId = params['comboId'];
        this.comboPortion = params['portion'];
        this.comboPrice = params['price'];
        if (this.chefId) {
          this.getGenieProfile(this.chefId);
          if (this.cart) {
            this.isCartGenie = this.chefId === this.cart.genieId;
          }
        } else if (this.genieName) {
          this.getGenieProfile(null, this.genieName);
        }
      },
    });

    this.getGenieAvailabilities();

    this.sub$.add(
      this.store.select(selectCart).subscribe({
        next: (cart) => {
          this.cart = cart;
          if (this.cart) {
            this.serviceStyle = {
              id: this.cart.serviceStyleId,
              serviceType: this.cart.serviceType,
              servicePrice: this.cart.servicePrice,
              person: this.cart.servicePortion,
            };
            if (this.cart.basketDetails.length > 0 && this.cart.genieId === this.chefId) {
              this.updateCartDetailIdAlacarte();
            }
          }
          this.isCartGenie = cart ? (this.chefId === cart.genieId) : false;
          if (!cart || !cart.availablityDate) {
            this.selectedDate = null;
            this.timeSlots = [];
            this.selectedTime = '';
          } else if (this.isCartGenie && cart && cart.availablityDate) {
            if (!this.selectedDate) {
              this.selectedCalendarDate = startOfMonth(new Date(cart.availablityDate));
              this.getGenieAvailabilities();
              this.selectedDate = new Date(cart.availablityDate);
              this.loadTimeSlots(cart.availablityDate, false);
            } else {
              this.selectedDate = cart.availablityDate ? new Date(cart.availablityDate) : null;
            }
            if ((new Date(cart.availablityDate).getMilliseconds() !== this.selectedDate?.getMilliseconds()) || this.selectedTime !== cart.toTime) {
              this.fetchGenieAvailabilitySubject.next();
            }
          }
          this.cartAddress = cart?.customerAddress || this.sessionStorageService.getDataWithoutEncrypt('cartAddress') || '';
        },
      })
    );

    this.sub$.add(
      this.overlayService.cartUpdatedStream.subscribe({
        next: ({ type, data, updateType }) => {
          this.comboDetail = null;
          if (this.isBrowser) {
            this.document.body.classList.remove('tw-overflow-hidden');
          }
          this.cartId = (this.localStorageService.getDataWithoutEncrypt('cartId') as string) || '';
          if (data?.genieId === this.chefId) {
            if (type === CartItemType.Dish) {
              this.genieMenu.map(d => {
                d.dishCollection.map((col) => {
                  if (data?.itemId === col.dishId) {
                    if (updateType === 'delete') {
                      col.isCartPortion = false;
                      col.portionPriceJson.map(p => p.isCartPortion = false);
                      col.cartDetailId = null;
                    } else {
                      col.isCartPortion = true;
                      col.portionPriceJson.map(p => p.isCartPortion = p.portion === data?.portionSize);
                    }
                    return;
                  }
                });
              });
              return
            }
            if (type === CartItemType.Combo) {
              this.specialsList.map(x => {
                if (x.comboId === data?.itemId) {
                  x.isCartPortion = false;
                  x.cartDetailId = null;
                  x.comboPriceJson.map(p => p.isCartPortion = false);
                }
              })
            }
          }
          // if (type === CartItemType.Dish) {
          //   this.getGenieDishes(this.chefId, this.cartId);
          // } else if (type === CartItemType.Combo) {
          //   this.getGenieCombos(this.chefId, this.cartId);
          // } else {
          //   this.getGenieDishes(this.chefId, this.cartId);
          //   this.getGenieCombos(this.chefId, this.cartId);
          // }
        },
      })
    );
    this.isCartLoaded$ = this.store.select(selectCartLoaded);
  }

  updateCartDetailIdAlacarte(): void {
    this.cart?.basketDetails.forEach((x) => {
      const findIdx = this.genieMenu.findIndex(cat => cat.categoryId === x.categoryId);
      if (findIdx !== -1)
        this.genieMenu[findIdx].dishCollection.map(dish => dish.cartDetailId = x.id);
    })
  }

  updateCartDetailIdCombo(): void {
    this.cart?.comboItemList.forEach((x) => {
      const findIdx = this.specialsList.findIndex(d => d.comboId === x.comboId);
      this.specialsList[findIdx].cartDetailId = x.id;
    })
  }

  setTitleAndMeta(genieName: string, aboutMe: string, genieId: string, imageUrl: string): void {
    if (genieName) {
      this.oldTitle = this.title.getTitle()
      this.title.setTitle('Personal Chef | ' + genieName + ' | CookinGenie');
      const description: HTMLMetaElement | null =
        this.meta.getTag('name="description"');
      if (description) {
        this.meta.removeTagElement(description);
      }
      this.meta.addTag({
        name: 'description',
        content: (aboutMe?.length > 120 ? aboutMe.slice(0, 120) : aboutMe) + ' | See the menu ' + genieName + ' offers. Get your personal chef now.',
      });
      const canonicalUrl = `/genie/${getFormattedGenieName(genieName)}/${genieId}`;
      this.metaService.createCanonicalURLManully(canonicalUrl, true);
      this.meta.updateTag({
        property: 'og:image',
        content: imageUrl,
      });
    }
  }

  goBack(): void {
    this.router.navigate(['explore', 'chef']);
  }

  onDateSelection(ev: CalendarSelectionModal): void {
    const date = format(new Date(ev.date), DEFAULT_DATE_YEAR_MONTH_DAYS);
    const _date = date.substring(0, 10);
    const splitDate = _date.split('-');
    this.selectedDate = new Date(Number(splitDate[0]), Number(splitDate[1]) - 1, Number(splitDate[2]), 0, 0, 0)
    this.selectedTime = '';
    this.loadTimeSlots(date, true);
    if (!this.isCartGenie) {
      this.store.dispatch(setSearchDateAndTime({
        date
      }));
      return;
    }
  }

  onTimeSlotSelection(val: TagClickEvent, item: TimeSlot): void {
    if (!this.cart) {
      return;
    }
    if (!this.selectedDate) {
      return;
    }
    this.timeSlots.forEach((slot) => {
      slot.isSelected = false;
    });
    this.selectedTime = val.label;
    item.isSelected = true;
    const date = format(new Date(this.selectedDate), DEFAULT_DATE_YEAR_MONTH_DAYS);
    this.sessionStorageService.saveDataWithoutEncrypt('cartDate', date);
    this.sessionStorageService.saveDataWithoutEncrypt('cartTime', val.label);
    this.store.dispatch(updateCartSlot({
      date,
      time: val.label
    }));
    if (this.cart && this.selectedDate) {
      const payload: BookSlotPayload = {
        cartId: this.cartId,
        genieId: this.chefId,
        avaliablityDate: format(
          this.selectedDate,
          DEFAULT_DATE_YEAR_MONTH_DAYS
        ),
        toTime: val.label,
        portionSize: this.getMaxPortionInCart(this.cart),
      };
      this.store.dispatch(
        bookCartSlot({
          payload,
        })
      );
    }
  }

  loadTimeSlots(date: string, calendarSelection?: boolean): void {
    this.isTimeSlotsLoading = true;
    const [maxPortion, servicePortion, serviceId] = this.getInfoForGenieAvailability(this.cart);
    this.sub$.add(
      this.chefService
        .getGenieTimeSlots({
          genieId: this.chefId,
          scheduleDate: date,
          portionSize: maxPortion,
          serviceStyleId: serviceId,
          serviceStylePortion: servicePortion
        })
        .pipe(finalize(() => (this.isTimeSlotsLoading = false)))
        .subscribe({
          next: (timeSlots) => {
            this.timeSlots = timeSlots;
            if (!calendarSelection || this.cart?.toTime) {
              const time =
                this.cart?.toTime ||
                this.sessionStorageService.getDataWithoutEncrypt('cartTime');
              if (time) {
                this.selectedTime = time;
                this.timeSlots.forEach((slot) => {
                  slot.isSelected = slot.id === time;
                });
              }
            }
          },
        })
    );
  }

  showDrawer(show: boolean): void {
    this.showChefSpecialDrawer = show;
    this.comboDetail = null;
    if (this.isBrowser) {
      this.document.body.classList.remove('tw-overflow-hidden');
    }
  }

  handleCustomizeSpecial(ev: CustomizeSpecialEvent): void {
    if ((ev.type === 'add' || ev.type === 'update') && this.genie) {
      this.menuService
        .getComboDetail(ev.comboId, this.genie.genieId, this.cartId)
        .subscribe({
          next: (comboDetail) => {
            this.comboDetail = comboDetail;
            if (ev.portion) {
              this.comboDetail.portionSize = ev.portion;
            }
            if (ev.price) {
              this.comboDetail.price = ev.price;
            }
            if (this.isBrowser) {
              this.document.body.classList.add('tw-overflow-hidden');
            }
          },
        });
    }
    if (ev.type === 'update_portion' && ev.comboId) {
      const obj: SummaryCartActionEvent = {
        type: SummaryCartAction.UPDATE_ITEM,
        itemId: ev.comboId,
        portion: ev.portion,
        price: ev.price,
      }
      this.handleCartChanges(obj);
    }
  }

  updateInstruction(ev: AddDishEvent): void {
    if (ev.type === 'update_instruction' && ev.cartItemId && ev.itemId && ev.instruction) {
      this.store.dispatch(updateCartItemInstruction({ cartItemId: ev.cartItemId, menuItemId: ev.itemId, instructionNote: ev.instruction, isCombo: true }));
    }
  }

  handleCartChanges(changes: SummaryCartActionEvent): void {
    if (changes.type === SummaryCartAction.DELETE_ITEM && changes.itemId) {
      this.store.dispatch(deleteCartItem({ itemId: changes.itemId }));
    } else if (changes.type === SummaryCartAction.CHECKOUT) {
      if (!this.cart?.availablityDate ||
        !this.cart.fromTime ||
        !this.cart.toTime
      ) {
        this.overlayService.setOverlay({
          type: OverlayType.TAKE_CART_SLOT,
          data: {
            item: {} as AddToCartItem,
            cart: this.cart,
            fromChefDetail: true,
          },
        });
      } else {
        this.router.navigate(['/checkout']);
      }
    } else if (
      changes.type === SummaryCartAction.UPDATE_ITEM &&
      changes.itemId &&
      changes.portion &&
      changes.price
    ) {
      this.store.dispatch(
        updateCartItem({
          itemId: changes.itemId,
          portion: changes.portion,
          price: changes.price,
          itemType: Number(changes.itemType)
        })
      );
    }
  }
  private getMaxPortionInCart(cart: Cart) {
    let portion = 2;
    if (cart.basketDetails.length) {
      cart.basketDetails.forEach((item) => {
        if (item.portionSize > portion) {
          portion = item.portionSize;
        }
      });
    } else if (cart.comboItemList.length) {
      cart.comboItemList.forEach((combo) => {
        if (combo.portionSize > portion) {
          portion = combo.portionSize;
        }
      });
    }
    return portion;
  }

  private getGenieDishes(chefId: string, cartId: string): void {
    this.isMenuLoaded = false;
    const model = {
      genieId: chefId,
      cartKey: cartId || undefined,
    };
    this.chefService
      .getGenieDishes(model)
      .pipe(finalize(() => (this.isMenuLoaded = true)))
      .subscribe({
        next: ([dishes, totalCount]) => {
          this.totalDishCount = totalCount;
          this.genieMenu = dishes.map((d) => {
            d.collection = d.dishCollection.map((col) => {
              col.portionPriceJson = col.portionPriceList;
              col.cartInstruction = col.instruction
              return col;
            });
            d.count = d.perCategoryDishCount;
            d.name = d.categoryName;
            return d;
          });
        },
      });
  }

  private getGenieCombos(chefId: string, cartId: string): void {
    this.isSpecialsLoaded = false;
    const model = {
      genieId: chefId,
      cartKey: cartId || undefined,
    };
    this.chefService
      .getGenieCombos(model)
      .pipe(finalize(() => (this.isSpecialsLoaded = true)))
      .subscribe({
        next: (specials) => {
          this.specialsList = specials.map((sp) => {
            sp.comboName = sp.name || '';
            sp.imagePath = sp.thumbnailImage ? sp.thumbnailImage : sp.bannerImage || '';

            return sp;
          });
        },
      });
  }

  private getComboDetail(comboId: string, genieId: string, cartId?: string): void {
    this.menuService.getComboDetail(comboId, genieId, cartId).subscribe({
      next: (comboDetail) => {
        this.comboDetail = comboDetail;
        if (this.comboPortion) {
          this.comboDetail.portionSize = this.comboPortion;
        }
        if (this.comboPrice) {
          this.comboDetail.price = this.comboPrice;
        }
      },
    });
  }

  private getGenieProfile(chefId: string | null, genieName?: string): void {
    this.chefService
      .getGenieProfile(chefId, genieName)
      .pipe(finalize(() => (this.isGenieLoaded = true)))
      .subscribe({
        next: (genie) => {
          if (!this.chefId) {
            this.chefId = genie.genieId;
          }
          this.genie = genie;
          if (genie.coverImages) {
            this.coverImage = genie.coverImages.map(value => value.coverImage);
          } else {
            this.coverImage = ['https://minio-la.taazaa.cloud/cookingenie-stage-pub/GenieCoverImage/defaultImage.png'];
          }
          this.setGenieTagInfo(genie);
          this.setGenieOfferings(genie);
          if (this.comboId) {
            this.getComboDetail(this.comboId, this.genie.genieId, this.cartId);
          }
          this.fetchGenieAvailabilitySubject.next();
          const genieImagePath = this.genie.genieImagePath || '';
          this.setTitleAndMeta(this.genie.genieName, this.genie.aboutMe, this.genie.genieId, genieImagePath);
          if (this.genie.comboCount && this.genie.comboCount > 0) {
            this.getGenieCombos(this.chefId, this.cartId);
            this.activeTabType = this.genieMenuType.COMBO_MENU;
          }
          if (this.genie.dishCount && this.genie.dishCount > 0) {
            this.getGenieDishes(this.chefId, this.cartId);
            if (!this.genie.comboCount) {
              this.activeTabType = this.genieMenuType.ALACARTE_MENU;
            }
          }
          if (genieName && !chefId) {
            if (this.cart) {
              this.isCartGenie = this.chefId === this.cart.genieId;
            }
          }
          this.getGenieMenu();
          this.getGenieReviews(this.genie.genieId);
        }, error: () => {
          // Redirect to explore chef page when genie does not exists or is offline
          this.router.navigate(['explore', 'chef']);
        }
      });
  }

  getGenieMenu(): void {
    this.route.queryParams
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        if (res) {
          const menuType = res['menu'];
          if (menuType == 'alacarte') {
            this.activeTabType = this.genieMenuType.ALACARTE_MENU;
          }
          else if (menuType == 'chefspecials' && (this.genie?.comboCount && this.genie.comboCount > 0)) {
            this.activeTabType = this.genieMenuType.COMBO_MENU;
          }
          else if (menuType == 'mealprep' && (this.genie?.mealPrepCount && this.genie.mealPrepCount > 0)) {
            this.activeTabType = this.genieMenuType.MEAL_PREP_MENU;
            this.isMealPrepLoaded = false;
            this.getMealPrepMenu();
          }
          const menu = this.activeTabType == 0 ? 'alacarte' : this.activeTabType == 1 ? 'chefspecials' : 'mealprep';
          this.router.navigate(['.'], { relativeTo: this.route, queryParams: { menu } });
        }
      })
  }

  onPageChanged(page: number): void {
    this.getGenieReviews(this.chefId, page, 5);
  }

  private getGenieReviews(genieId: string, page = 1, size = 5): void {
    this.isReviewLoaded = false;
    this.chefService
      .getGenieReviews(genieId, page, size)
      .pipe(finalize(() => (this.isReviewLoaded = true)))
      .subscribe({
        next: ([reviews, total, pageModel]) => {
          this.reviews = reviews;
          this.totalReviews = total;
          this.reviewPageModel = pageModel;
        },
      });
  }

  private setGenieTagInfo(genie: Genie): void {
    if (genie.city && genie.state) {
      this.genieTagInfo.push({ icon: 'other-location-filled', color: 'secondary-900', label: `${genie.city}, ${genie.state}`, name: 'location' });
    }
    this.genieTagInfo.push({ icon: 'kitchen-filled', color: 'secondary-900', label: `${genie.dishCount || 0} Dish${Number(genie.dishCount || 0) > 1 ? 'es' : ''}`, name: 'dishes' });
    this.genieTagInfo.push({ icon: 'star', color: 'secondary-900', label: `${Number(genie.rating || 0).toFixed(1)}`, name: 'rating' });
    this.genieTagInfo.push({ icon: 'badge-dollar', color: 'secondary-900', label: `Checkout minimum $${(genie.minimumOrderValue || 0).toFixed(2)}`, name: 'min-order', });
  }

  private setGenieOfferings(genie: Genie): void {
    if (genie.serviceList?.length) {
      this.genieOfferings.push({
        id: '', name: 'Service Offered', displayType: 'checkbox', show: false,
        options: genie.serviceList.map((sl) => {
          return { id: sl.serviceStyleId, name: sl.serviceStyleName, isSelected: false, count: 1 };
        }),
      });
    }
    if (genie.category?.length) {
      this.genieOfferings.push({
        id: '', name: 'Categories', displayType: 'checkbox', show: false,
        options: genie.category.map((c) => {
          return { id: c, name: c, isSelected: false, count: 1 };
        }),
      });
    }
    if (genie.cuisines?.length) {
      this.genieOfferings.push({
        id: '', name: 'Cuisines', displayType: 'checkbox', show: false,
        options: genie.cuisines.map((c) => {
          return { id: c, name: c, isSelected: false, count: 1 };
        }),
      });
    }
  }

  private setGenieFilters(availability: CalendarAvailability[]): void {
    this.genieFilters.push({
      id: 'chefAvailability',
      displayType: 'date',
      name: 'Chef Availability',
      show: true,
      options: [],
      dateOptions: availability,
    });
  }

  private getInfoForGenieAvailability(cart: Cart | null): [number, number, string] {
    const tuple: [number, number, string] = [2, 2, EMPTY_GUID];
    if (cart && cart.genieId === this.chefId) {
      tuple[0] = this.getMaxPortionInCart(cart);
      tuple[1] = cart.servicePortion;
      tuple[2] = cart.serviceStyleId
    }
    return tuple;
  }

  getGenieAvailabilities(): void {
    this.fetchGenieAvailabilityStream$
      .pipe(
        switchMap(() => {
          if (!this.isCalendarMonthChange) {
            this.isAvailabilityLaoded = false;
            const storedDate = this.sessionStorageService.getDataWithoutEncrypt('cartDate');
            if (storedDate) {
              const _date = storedDate.substring(0, 10);
              const splitDate = _date.split('-');
              this.selectedCalendarDate = new Date(Number(splitDate[0]), Number(splitDate[1]) - 1, 1, 0, 0, 0);
            }
          }
          const monthStartDate = this.covertDateToYYYMMDD(this.selectedCalendarDate);
          const [maxPortion, servicePortion, serviceId] = this.getInfoForGenieAvailability(this.cart);
          const payload: GenieAvailabilityPayload = {
            genieId: this.chefId,
            portionSize: maxPortion,
            serviceStyleId: serviceId,
            serviceStylePortion: servicePortion,
            selectedDate: {
              startDate: monthStartDate,
              duration: 31
            }
          };
          return this.chefService.getGenieAvailability(payload);
        }),
        catchError(() => []),
      )
      .subscribe({
        next: (dates) => {
          this.availableDates = dates;
          this.setGenieFilters(dates);
          this.isAvailabilityLaoded = true;
          if (!this.isCalendarMonthChange) {
            if (this.isCartGenie) {
              const date = (this.cart && this.cart.availablityDate) ? this.cart.availablityDate : this.sessionStorageService.getDataWithoutEncrypt('cartDate');
              if (date) {
                const _date = date.substring(0, 10);
                const splitDate = _date.split('-');
                this.selectedDate = new Date(Number(splitDate[0]), Number(splitDate[1]) - 1, Number(splitDate[2]), 0, 0, 0);
                this.loadTimeSlots(date);
              }
            } else {
              const _date = this.searchInfo.date.preferredDate.substring(0, 10);
              const splitDate = _date.split('-');
              this.selectedDate = _date ? new Date(Number(splitDate[0]), Number(splitDate[1]) - 1, Number(splitDate[2]), 0, 0, 0) : null;
            }
          }
        },
      });
  }

  covertDateToYYYMMDD(date: Date): string {
    const yearNumber = date.toLocaleString('default', { year: 'numeric' });
    const monthNumber = date.toLocaleString('default', { month: '2-digit' });;
    const dayNumber = date.toLocaleString('default', { day: '2-digit' });;
    return yearNumber + '-' + monthNumber + '-' + dayNumber;
  }

  onCalendarMonthChange(event: Date): void {
    if (event) {
      this.isCalendarMonthChange = true;
      const isPreviousDate = event.setHours(0, 0, 0, 0) < this.today.setHours(0, 0, 0, 0);
      this.selectedCalendarDate = isPreviousDate ? this.today : event;
      setTimeout(() => {
        this.fetchGenieAvailabilitySubject.next();
      }, 400);
    }
  }

  scrollToRating(e: Event, id: string) {
    if (this.isBrowser) {
      const getSectionPositon = this.document.getElementById(id)?.getBoundingClientRect();
      const getNavElemPostion = this.document.getElementById('chefCategoriesNav')?.getBoundingClientRect().height || 0;
      window.scrollTo({
        behavior: 'smooth',
        top: (Number(getSectionPositon?.top) - Number(getNavElemPostion)) - this.document.body.getBoundingClientRect().top - 80
      });
    }
  }

  scrollToWinTop(): void {
    window.scrollTo({ behavior: 'smooth', top: 0 });
  }

  onChangeTab(type: number): void {
    this.activeTabType = type;
    const menu = type == 0 ? 'alacarte' : type == 1 ? 'chefspecials' : 'mealprep';
    this.router.navigate(['.'], { relativeTo: this.route, queryParams: { menu } });
    if (this.activeTabType === this.genieMenuType.MEAL_PREP_MENU) {
      this.isMealPrepLoaded = false;
      this.getMealPrepMenu();
    }
  }

  getMealPrepMenu(): void {
    const payload = {
      genieId: this.chefId,
      cartKey: this.cartId || undefined,
      statusId: 4
    };
    this.chefService.getMealPrepListByGenieId(payload).pipe(
      finalize(() => (this.isMealPrepLoaded = true)),
      takeUntil(this.ngUnsubscribe$)
    ).subscribe({
      next: res => {
        this.mealPrepCollection = res;
      }
    })
  }
  setDefaultOGImageMeta(): void {
    this.meta.updateTag({ property: 'og:image', content: `${env.webUrl}/assets/images/brand/cookingenie_logo.jpg` });
  }

  resetMetaTags(): void {
    this.title.setTitle(this.oldTitle);
    const description: HTMLMetaElement | null = this.meta.getTag('name="description"');
    if (description) {
      this.meta.removeTagElement(description);
    }
    this.meta.removeTag('rel="canonical"');
    const ogImage: HTMLMetaElement | null = this.meta.getTag('property="og:image"');
    if (ogImage) {
      this.meta.removeTagElement(ogImage);
    }
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    const scrollThreshold=400;
    const offset = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
    this.isWindowScrolled = offset > scrollThreshold; 
  }

  ngOnDestroy(): void {
    this.resetMetaTags();
    this.setDefaultOGImageMeta();
    this.sub$.unsubscribe();
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }
}
