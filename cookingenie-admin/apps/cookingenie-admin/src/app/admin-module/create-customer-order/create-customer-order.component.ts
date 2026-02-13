import { Component, ElementRef, OnDestroy, OnInit } from '@angular/core';
import { Guid } from 'guid-typescript';
import { BehaviorSubject, concat, Observable, of, Subject } from 'rxjs';
import {
  catchError,
  debounceTime,
  distinctUntilChanged,
  map,
  switchMap,
  takeUntil,
  tap,
} from 'rxjs/operators';
import Swal from 'sweetalert2';
import { ToastrService } from 'ngx-toastr';
import * as moment from 'moment';
import * as data from '../../../assets/json/order-combo.json';
import { MealPrepService, FadeInAnimation, SlideInOutAnimation, SlideUpDownAnimation, ManageOrderService, SharedService, OrderModel, CartInfo, DEFAULT_DATE_YEAR_MONTH_DAY, DEFAULT_DATE_YEAR_MONTH_DAYS, calucateTipAmount, CalculationModel } from '@cookingenie/utility';

import { BsDatepickerConfig } from 'ngx-bootstrap/datepicker';
import { format } from 'date-fns';
import { WindowRef } from '@cookingenie/utility';

// interface BsDatePickerStoreView {
//   date: Date,
//   mode: keyof { 'day', 'month', 'year'}
// }
// interface BsDatePickerStoreData {
//   view:BsDatePickerStoreView
// }

@Component({
  selector: 'app-create-customer-order',
  templateUrl: './create-customer-order.component.html',
  styleUrls: ['./create-customer-order.component.scss'],
  animations: [SlideInOutAnimation, SlideUpDownAnimation, FadeInAnimation],
})
export class CreateCustomerOrderComponent implements OnInit, OnDestroy {
  public dietaryRestriction;
  public scheduleTimeSlotMin = [
    { id: '00', value: '00' },
    { id: '30', value: '30' },
  ];
  public ngUnsubscribe$ = new Subject();
  public customerName: any = null;
  public searchQueryChanged: Subject<string> = new Subject<string>();
  comboCategoryModel = [];
  public tipCollection = [];
  public selectedTipValue = 0;
  public checkedTipValue = 0;
  public otherTipValue = null;
  public decimalAccept = 2;
  public isAddressAdded = false;
  public checkDieatryInstructionMandate = true;
  public editModeServiceStyle = false;
  public dietaryData: any;
  public tipOtherValueUpdate = new Subject<any>();
  /* public ServiceStylePortion: number = 0;*/
  public cartInfoModel: CartInfo = {
    cuisineName: '',
    discountPrice: '',
    id: '',
    imagePath: '',
    instructionNote: '',
    menuItemId: '',
    menuItemName: '',
    portionSize: '',
    price: '',
    createdOn: '',
    portionPriceJson: [],
    comboItemDetail: [],
    comboCategoryList: [],
    mealPrepDayCollection: [],
  };
  public orderModel: OrderModel = {
    amount: 0,
    tipAmount: 0,
    customerId: Guid.EMPTY,
    dietaryInstruction: null,
    isDietaryAccepted: false,
    dietaryRestrictionCollection: null,
    isPayLater: false,
    cartInfo: [],
    cardInfo: null,
    cartcomboInfo: [],
    cartMealPrepInfo: [],
    serviceTypeId: 'd6353756-598e-78b1-0df9-0dc5d1752461',
    serviceStyleAmount: 0,
    serviceStylePortion: 0,
    cartHeaderInfo: {
      AddressInstruction: '',
      GenieName: '',
      AvaliablityDate: '',
      AvaliablityId: '',
      GenieId: '',
      GenieEmail: '',
      GeniePhoneNumber: '',
      GenieImage: '',
      ToTime: '',
      FromTime: '',
      CustomerAddress: '',
      CustomerAddressId: Guid.EMPTY,
      CustomerName: '',
    },
  };
  public calculationModel: CalculationModel = {
    customerId: '',
    orderTotalAmount: 0,
    couponCode: '',
    giftCode: '',
    isWallet: false,
    cartItems: [],
    genieId: '',
    genieName: ''
  }
  instructiondishid: any;
  instructionComboCategoryId: any;
  public people$: Observable<any>;
  public peopleInput$ = new Subject<string>();
  public peopleLoading = false;
  minimumOrderValue = 0;
  customer: any = null;
  selectedAddress: any = '';
  addressList: any = [];
  creditCardList: any = [];
  customerProfile: any = null;
  selectedGenie: any = '';
  selectedDate: any = '';
  selectedSlot: any = '';
  genieList: any = [];
  genieAvaliablity = [];
  genieMenuList = [];
  avaliablityData = [];
  avaliablitySlots = [];
  showDishList = false;
  hasCreateCustomerVisible = false;
  hasCreateCustomerAddressVisible = false;
  portionsize: any;
  public emptyGuid = Guid.EMPTY;
  genieId: any;
  public isInstructionVisibleIndex = -1;
  public isInstructionVisibleCategory = '';
  public hasProceedToCheckout = false;
  public selectedHour = null;
  public selectedMin: any = { id: '00', value: '00' };
  public timeModel = {
    hour: '',
    minute: '00',
  };
  duration: number = 0;
  public activeMenuType = 2;
  public comboCollection = [];
  private tempComboData: any = (data as any).default;
  public comboId: any = null;
  public collapesSection = -1;
  public isDietary = true;
  public dietaryCollection = [];
  public serviceStylelist = [];
  public isDietaryDataAdded = false;
  public otherDietaryValue = new Subject<string>();
  public selectedServiceStyle: any;

  public serviceStylePrice = 0;
  public serviceStylePortion: number = 2;
  public servicePortion = [];
  public serviceComboPortion = [];
  public serviceStyleTotal = 0;
  public selectedPortionSize: any;
  public serviceType: any;
  public id: any;
  public orderFromTime = '';
  public isServicePortionNotAdded = false;
  public isPortionNotInRange = false;
  public ServiceItemPortion: number = 0;
  public ServiceComboPortion: number = 0;
  public inputcall: boolean = false;
  public mealPrepCollection: any = [];
  public searchTerm: string = '';
  styles = {
    height: '37px',
    top: '12px',
  };
  enabledDates: any = [];
  bsConfig!: Partial<BsDatepickerConfig>;
  datePickerInitialized: boolean = false;
  public isDatePickerDisabled = false;
  public tipAmount: number = 0;
  // lastKnownViewDate!: Date;

  constructor(
    private manageOrderService: ManageOrderService,
    private _alertService: ToastrService,
    private sharedService: SharedService,
    private mealPrepService: MealPrepService,
  ) {
    this.tipOtherValueUpdate
      .pipe(debounceTime(500), distinctUntilChanged())
      .subscribe((value) => {
        this.onChangeOtherTipValue(value);
      });
    this.otherDietaryValue
      .pipe(debounceTime(1000), distinctUntilChanged())
      .subscribe((value) => {
        let item = this.dietaryCollection[this.dietaryCollection.length - 1];
        item.value = value;
        //this.setDietary(item);
      });
    this.bsConfig = {
      showWeekNumbers: false,
      dateInputFormat: 'MM/DD/YYYY',
      containerClass: 'theme-default',
      minDate: new Date()
    }
  }

  ngOnInit(): void {
    this.loadPeople();
    this.getTipConfiguration();
  }

  onSearch(event) {
    this.searchTerm = event;
  }

  searchByName(text): void {
    this.searchQueryChanged.next(text);
  }

  private loadPeople() {
    this.people$ = concat(
      of([]),
      this.peopleInput$.pipe(
        debounceTime(500),
        distinctUntilChanged(),
        tap(() => (this.peopleLoading = true)),
        switchMap((term) =>
          this.manageOrderService.searchCustomers(term).pipe(
            map((res: any) => (res && res.data) || []),
            catchError(() => of([])),
            tap(() => (this.peopleLoading = false))
          )
        )
      )
    );
  }

  GetMinimumOrderValue() {
    this.manageOrderService
      .GetMinimumOrderValue(this.genieId)
      .subscribe((result) => {
        this.minimumOrderValue = result?.data;
      });
  }
  getCustomerDetail(customerId) {
    this.addressList = [];
    this.selectedAddress = '';
    if (customerId) {
      this.orderModel.customerId = customerId;
      this.calculationModel.customerId = customerId;
      this.manageOrderService
        .getCustomerProfile(customerId)
        .pipe(takeUntil(this.ngUnsubscribe$))
        .subscribe((result) => {
          this.getCustomerAddress(customerId);
          this.getDietaryInstriction(customerId);

          /* this.getServiceStyle();*/
          this.customerProfile = result?.data;
          this.orderModel.cartHeaderInfo.CustomerName =
            this.customerProfile.customerName;
        });
    }
  }

  getDietaryInstriction(customerId) {
    this.manageOrderService
      .getDietaryInstriction(customerId)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        if (res) {
          this.dietaryCollection = res?.data?.userDietaryDto;
          if (!this.dietaryCollection.find((x: any) => x.isSelected === true)) {
            this.isDietary = false;
          }
          this.checkDieatryInstructionMandate = this.isDietary;
        }
      });
  }

  getServiceStyle() {
    this.manageOrderService
      .getServiceStyle(this.genieId)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        if (res) {
          this.serviceStylelist = res?.data;
          this.selectedServiceStyle = res?.data[0];
        }
      });
  }

  getCustomerAddress(customerId) {
    if (customerId) {
      this.manageOrderService
        .getCustomerAddress(customerId)
        .pipe(takeUntil(this.ngUnsubscribe$))
        .subscribe((result) => {
          this.addressList = result?.data;
          if (this.addressList && this.addressList.length == 1) {
            this.selectedAddress = this.addressList[0];
            this.addressChange();
          }
          if (this.addressList.length > 0 && this.isAddressAdded == true) {
            this.selectedAddress = this.addressList[0];
            this.addressChange();
          }

          // this.getCustomerCard(customerId);
          // this.GetReferralStats(customerId);
        });
    }
  }
  getCustomerCard(customerId) {
    if (customerId) {
      this.manageOrderService
        .getCustomerCard(customerId)
        .pipe(takeUntil(this.ngUnsubscribe$))
        .subscribe((result) => {
          this.creditCardList = result?.data;
        });
    }
  }

  get serviceFeePercent(){
    return WindowRef.identity.serviceFeePercent;
  }

  get serviceFee() {
    const serviceFee=(this.serviceFeePercent/100)*(this.orderModel?.amount+this.serviceStyleTotal);
    return serviceFee;
  }
  addressChange() {
    this.orderModel.cartHeaderInfo.AddressInstruction =
      this.selectedAddress.specialInstruction;

    let address2 = this.selectedAddress.addressLine2 ? this.selectedAddress.addressLine2 + ',' : '';
    let addressType =
      this.selectedAddress.addressType == null
        ? ''
        : '<strong>' + this.selectedAddress.addressType + '</strong>-';
    this.orderModel.cartHeaderInfo.CustomerAddress =
      addressType +
      this.selectedAddress.addressLine1 +
      ',' +
      address2 +
      this.selectedAddress.city +
      ',' +
      this.selectedAddress.stateCode +
      '-' +
      this.selectedAddress.zipCode;
    this.orderModel.cartHeaderInfo.CustomerAddressId =
      this.selectedAddress.addressId;
    // Reset Other Fields
    this.selectedGenie = '';
    this.datePickerInitialized = false;
    this.selectedDate = '';
    this.selectedSlot = '';
    this.orderModel.cartInfo = [];
    this.getGenieList();
  }

  getDuration() {
    let portionCartSize = Math.max.apply(Math, this.orderModel.cartInfo.map(function (o) { return o.portionSize; }));
    let portionComboSize = Math.max.apply(Math, this.orderModel.cartcomboInfo.map(function (o) { return o.portionSize; }));
    let portionMealPrepSize = Math.max.apply(Math, this.orderModel.cartMealPrepInfo.map(function (o) { return o.portionSize; }));
    let portionDuration = this.getPortionDuration();

    // let portionSize = this.orderModel.cartMealPrepInfo?.length > 0 ? portionMealPrepSize : Math.max(portionCartSize, portionComboSize);
    // let itemType = this.orderModel.cartMealPrepInfo?.length > 0 ? 4 : 1;
    if (portionDuration.length > 0) {
      this.manageOrderService
        .getAdminPortionDuration(portionDuration)
        .pipe(takeUntil(this.ngUnsubscribe$))
        .subscribe((result: any) => {
          this.duration = result?.data;
        });
      this.getAvaliablity(this.genieId);
    }
  }

  getPortionDuration(): any {
    let portionDuration = [];
    const dish = this.orderModel.cartInfo.length > 0 ? this.orderModel.cartInfo.reduce((prev, current) => prev && prev.portionSize > current.portionSize ? prev : current) : 0;
    const combo = this.orderModel.cartcomboInfo.length > 0 ? this.orderModel.cartcomboInfo.reduce((prev, current) => prev && prev.portionSize > current.portionSize ? prev : current) : 0;
    const mealprep = this.orderModel.cartMealPrepInfo.length > 0 ? this.orderModel.cartMealPrepInfo.reduce((prev, current) => prev && prev.portionSize > current.portionSize ? prev : current) : 0;
    if (dish != 0) {
      var model = {
        itemType: 1,
        portionSize: dish.portionSize,
      };
      portionDuration.push(model);
    }
    if (combo != 0) {
      var model = {
        itemType: 3,
        portionSize: combo.portionSize,
      };
      portionDuration.push(model);
    }
    if (mealprep != 0) {
      var model = {
        itemType: 4,
        portionSize: mealprep.portionSize,
      };
      portionDuration.push(model);
    }
    return portionDuration;
  }

  comboPortionChange(combo, index) {
    const selectedPortion = combo.portionPriceJson[index - 1];
    let dishesUpdatePrice = 0;
    let updateSelectedComboPrice = this.orderModel.cartcomboInfo.find(
      (x) => x.menuItemId == combo.comboId
    );
    if (updateSelectedComboPrice) {
      updateSelectedComboPrice.portionSize = selectedPortion.portion;
      updateSelectedComboPrice.price = selectedPortion.price;
      updateSelectedComboPrice.finalPrice = 0;
      combo.price = selectedPortion.price;
      combo.portionSize = selectedPortion.portion;
      updateSelectedComboPrice.comboItemDetail.forEach((dish) => {
        // dish.showPrice = dish.price * combo.portionSize; - amit
        dish.showPrice = selectedPortion.price;
        if (dish.isExtraCost) {
          dishesUpdatePrice = dishesUpdatePrice + dish.showPrice;
        }
      });
      updateSelectedComboPrice.finalPrice =
        updateSelectedComboPrice.price + dishesUpdatePrice; //* selectedPortion.portion
      let totalAmount = 0;
      if (this.orderModel && this.orderModel.cartInfo.length > 0) {
        this.orderModel.cartInfo.forEach((x) => {
          totalAmount += x.price;
        });
        this.orderModel.amount = totalAmount;
      }
      if (this.orderModel && this.orderModel.cartMealPrepInfo.length > 0) {
        this.orderModel.cartMealPrepInfo.forEach((x) => {
          totalAmount += x.price;
        });
        this.orderModel.amount = totalAmount;
      }
      if (this.orderModel && this.orderModel.cartcomboInfo.length > 0) {
        this.serviceComboPortion = [];
        this.orderModel.cartcomboInfo.forEach((x) => {
          totalAmount += x.finalPrice;
          this.serviceComboPortion.push(x.portionSize);
        });
        const sum = this.serviceComboPortion.reduce(
          (acc, value) => acc + value,
          0
        );
        if (sum != 0) {
          this.ServiceComboPortion = sum;
        } else {
          this.ServiceComboPortion = 0;
        }
        this.orderModel.amount = totalAmount;
      }
      if (this.selectedDate) {
        this.getSlots();
      }
      this.comboId = null;
      combo.comboViewCategoriesDto.map(category => {
        category.comboViewDishesDto.map(dish => {
          dish.isAlreadyInCart = false;
        });
      })
      this.calculateServiceStylePrice();
    } else {
      combo.price = selectedPortion.price;
      combo.portionSize = selectedPortion.portion;
    }

  }
  portionChange(item) {
    const modeldish = this.orderModel.cartInfo.find(
      (x) => x.menuItemId == item.id
    );
    this.orderModel.cartInfo.forEach((menu, index) => {
      if (menu.menuItemId === item.id) {
        this.orderModel.cartInfo.splice(index, 1);
      }
    });
    let findObj = item.portionPriceJson.find(
      (x) => x.portion == item.portionsize
    );
    let model = {
      portionPriceJson: item.portionPriceJson,
      cuisineName: item.cusine,
      discountPrice: 0,
      imagePath: item.imagePath,
      categoryName: item.categoryName,
      categoryId: item.categoryId,
      instructionNote: modeldish ? modeldish.instructionNote : null,
      menuItemId: item.id,
      comboItemDetail: [],
      menuItemName: item.name,
      portionSize: findObj.portion,
      price: findObj.price,
      createdOn: new Date(),
      itemTypeId: 1,
      id: Guid.EMPTY,
    };
    item.added = true;
    item.price = findObj.price;
    this.orderModel.cartInfo.push(model);
    let selectedItem = {
      itemTypeId: 1,
      id: item.id,
      itemName: item.name,
      amount: findObj.price,
    };
    const itemIndex = this.calculationModel.cartItems.findIndex(cartItem => cartItem.id === selectedItem.id);
    if (itemIndex !== -1) {
      this.calculationModel.cartItems[itemIndex] = selectedItem;
    } else {
      this.calculationModel.cartItems.push(selectedItem);
    }
    let totalAmount = 0;
    if (this.orderModel && this.orderModel.cartInfo.length > 0) {
      this.servicePortion = [];
      this.orderModel.cartInfo.forEach((x) => {
        totalAmount += x.price;
        this.servicePortion.push(x.portionSize);
      });
      const maxServicePortion = Math.max(...this.servicePortion);
      this.ServiceItemPortion = maxServicePortion;
      this.orderModel.amount = totalAmount;
    }
    if (this.orderModel && this.orderModel.cartcomboInfo.length > 0) {
      //let totalAmount = 0;
      this.orderModel.cartcomboInfo.forEach((x) => {
        totalAmount += x.finalPrice;
      });
      this.orderModel.amount = totalAmount;
    }
    if (this.orderModel && this.orderModel.cartMealPrepInfo.length > 0) {
      this.orderModel.cartMealPrepInfo.forEach((x) => {
        totalAmount += x.price;
      });
      this.orderModel.amount = totalAmount;
    }
    this.datePickerInitialized = false;
    this.selectedDate = '';
    this.showDishList = false;
    this.orderModel.cartHeaderInfo.AvaliablityDate = '';
    this.orderModel.cartHeaderInfo.ToTime = '';
    this.orderModel.cartHeaderInfo.FromTime = '';
    if (this.selectedDate) {
      this.getSlots();
    }
    //this.getAvaliablity(this.genieId);
    this.calculateServiceStylePrice();
  }

  mealPrepPortionChange(item: any) {
    if (this.orderModel.cartMealPrepInfo.length > 0 && this.orderModel.cartMealPrepInfo[0].menuItemId !== item.itemId) {
      item.added = false;
      item.price = 0;
      item.portionize = null;
      this._alertService.error(
        'You can not add more than one meal prep in your order.'
      );
      return;
    }
    if (!this.orderModel?.cartcomboInfo?.length && !this.orderModel?.cartInfo?.length) {
      this.resetSelectedServiceStyle();
    }
    this.orderModel.cartMealPrepInfo.forEach((menu, index) => {
      if (menu.menuItemId === item.itemId) {
        this.orderModel.cartMealPrepInfo.splice(index, 1);
      }
    });
    let findObj = item.mealPrepPortionPriceJson.find(
      (x) => x.portion == item.portionsize
    );
    let model = {
      portionPriceJson: item.mealPrepPortionPriceJson,
      cuisineName: null,
      imagePath: item.bannerImage,
      menuItemId: item.itemId,
      mealPrepDayCollection: item.dayCollection,
      menuItemName: item.itemName,
      portionSize: findObj.portion,
      price: findObj.price,
      createdOn: new Date(),
      itemTypeId: 4,
      id: Guid.EMPTY,
    };
    item.added = true;
    item.price = findObj.price;
    this.orderModel.cartMealPrepInfo.push(model);
    let selectedItem = {
      itemTypeId: 4,
      id: item.itemId,
      itemName: item.itemName,
      amount: findObj.price,
    };
    const itemIndex = this.calculationModel.cartItems.findIndex(cartItem => cartItem.id === selectedItem.id);
    if (itemIndex !== -1) {
      this.calculationModel.cartItems[itemIndex] = selectedItem;
    } else {
      this.calculationModel.cartItems.push(selectedItem);
    }
    let totalAmount = 0;
    if (this.orderModel && this.orderModel.cartInfo.length > 0) {
      this.orderModel.cartInfo.forEach((x) => {
        totalAmount += x.price;
      });
      this.orderModel.amount = totalAmount;
    }
    if (this.orderModel && this.orderModel.cartcomboInfo.length > 0) {
      this.orderModel.cartcomboInfo.forEach((x) => {
        totalAmount += x.finalPrice;
      });
      this.orderModel.amount = totalAmount;
    }
    if (this.orderModel && this.orderModel.cartMealPrepInfo.length > 0) {
      this.orderModel.cartMealPrepInfo.forEach((x) => {
        totalAmount += x.price;
      });
      this.orderModel.amount = totalAmount;
    }
    this.datePickerInitialized = false;
    this.selectedDate = '';
    this.showDishList = false;
    this.orderModel.cartHeaderInfo.AvaliablityDate = '';
    this.orderModel.cartHeaderInfo.ToTime = '';
    this.orderModel.cartHeaderInfo.FromTime = '';
    if (this.selectedDate) {
      this.getSlots();
    }
    this.getAvaliablity(this.genieId);
  }

  onDateSelection(event) {
    if (this.datePickerInitialized) {
      this.selectedDate = this.formatDateString(event);
      this.getSlots();
    }
  }
  formatDateString(dateString: string): string {
    const date = new Date(dateString);
    const day = ("0" + date.getDate()).slice(-2);
    const month = ("0" + (date.getMonth() + 1)).slice(-2);
    const year = date.getFullYear()
    return `${year}-${month}-${day}`;
  }

  removeItem(item) {
    let removed = false;
    this.orderModel.cartInfo.forEach((menu, index) => {
      if (menu.menuItemId === item.id) {
        const removedPortion = menu.portionSize;
        item.added = false;
        item.price = 0;
        item.portionsize = null;

        this.orderModel.cartInfo.splice(index, 1);

        this.orderModel.amount = Math.abs(this.orderModel.amount - menu.price);
        this.servicePortion = this.servicePortion.filter((portion) => {
          if (!removed && portion === removedPortion) {
            removed = true;
            return false;
          }
          return true;
        });

        /*this.orderModel.amount = Math.abs(this.orderModel.amount - menu.price);*/
        /*        this.servicePortion = this.servicePortion.filter(item => item !== removedPortion);*/
        if (this.servicePortion.length > 0) {
          this.ServiceItemPortion = Math.max(...this.servicePortion);
        } else {
          this.ServiceItemPortion = 0;
        }
        this.calculateServiceStylePrice();
      }
    });
    this.calculationModel.cartItems = this.calculationModel.cartItems.filter(x => x.id !== item.id);
  }

  removeMealPrepItem(item: any) {
    this.orderModel.cartMealPrepInfo.forEach((menu, index) => {
      if (menu.menuItemId === item.itemId) {
        item.added = false;
        item.price = 0;
        item.portionsize = null;

        this.orderModel.cartMealPrepInfo.splice(index, 1);

        this.orderModel.amount = Math.abs(this.orderModel.amount - menu.price);
      }
    });
    this.calculationModel.cartItems = this.calculationModel.cartItems.filter(x => x.id !== item.itemId);
    this.resetMealPrepPortions();
    this.selectedDate = '';
    this.selectedHour = null;
    this.datePickerInitialized = false;
  }

  resetMealPrepPortions(): void {
    if (!this.orderModel.cartMealPrepInfo.length) {
      setTimeout(() => {
        this.mealPrepCollection.forEach(x => {
          x.portionsize = null
        })
      }, 1000);
    }
  }

  getGenieList() {
    let param = {
      cartkey: '00000000-0000-0000-0000-000000000000',
      zipCode: this.selectedAddress.zipCode,
      genieId: [],
      availableDate: [],
      cuisineId: [],
      page: 1,
      perPage: 100,
      isHostCustomer: this.customerProfile.isHost,
    };
    this.manageOrderService
      .getGenieList(param)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        this.genieList = result?.data?.collection;
      });
  }
  getAvaliablity(genieId) {
    this.datePickerInitialized = false;
    this.selectedDate = '';
    let portionCartSize = Math.max.apply(Math, this.orderModel.cartInfo.map(function (o) { return o.portionSize; }));
    let portionComboSize = Math.max.apply(Math, this.orderModel.cartcomboInfo.map(function (o) { return o.portionSize; }));
    let portionMealPrepSize = Math.max.apply(Math, this.orderModel.cartMealPrepInfo.map(function (o) { return o.portionSize; }));
    let portionDuration = this.getPortionDuration();
    const selectedDate = {
      startDate: format(new Date(), DEFAULT_DATE_YEAR_MONTH_DAYS),
      Duration: 365,
    };
    const cookingSlotModel = {
      GenieId: genieId,
      TotalRecord: null,
      OrderId: null,
      ServiceStyleId: this.orderModel.cardInfo?.length > 0 || this.orderModel.cartcomboInfo?.length > 0 ? this.selectedServiceStyle?.id : null,
      ServiceStylePortion: this.orderModel.cardInfo?.length > 0 || this.orderModel.cartcomboInfo?.length > 0 ? this.serviceStylePortion : 0,
      SelectedDate: selectedDate,
      PortionDuration: portionDuration,
    };
    this.manageOrderService
      .cookingDateNew(cookingSlotModel)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        this.isDatePickerDisabled = false;
        this.genieAvaliablity = result?.data;
        this.enabledDates = [];
        this.genieAvaliablity.map((item: any) => this.enabledDates.push(new Date(item.date)));
        if (this.enabledDates.length === 0) {
          this.isDatePickerDisabled = true;
        }
      });
  }

  onOpenCalendar(container) {
    this.datePickerInitialized = true;
  }

  getSlots() {
    let portionCartSize = Math.max.apply(Math, this.orderModel.cartInfo.map(function (o) { return o.portionSize; }));
    let portionComboSize = Math.max.apply(Math, this.orderModel.cartcomboInfo.map(function (o) { return o.portionSize; }));
    let portionMealPrepSize = Math.max.apply(Math, this.orderModel.cartMealPrepInfo.map(function (o) { return o.portionSize; }));
    let portionDuration = this.getPortionDuration();
    const model = {
      ScheduleDate: this.selectedDate,
      GenieId: this.genieId,
      OrderId: null,
      ServiceStyleId: this.orderModel.cardInfo?.length > 0 || this.orderModel.cartcomboInfo?.length > 0 ? this.selectedServiceStyle?.id : null,
      ServiceStylePortion: this.orderModel.cardInfo?.length > 0 || this.orderModel.cartcomboInfo?.length > 0 ? this.serviceStylePortion : 0,
      PortionDuration: portionDuration,
    };
    this.manageOrderService.getScheduleTimeSlot(model).subscribe((result) => {
      this.avaliablitySlots = result?.data;
    });
    this.selectedHour = null;
    this.orderModel.cartHeaderInfo.AvaliablityDate = this.selectedDate;
  }

  changeSlots() {
    if (this.selectedDate && this.selectedHour && this.selectedMin) {
      let selectedTime;
      if (this.selectedMin?.id == '30') {
        selectedTime = moment(this.selectedHour.id, 'h:mmA')
          .add(Number(this.selectedMin.id), 'minutes')
          .format('h:mmA');
      } else {
        selectedTime = moment(this.selectedHour.id, 'h:mmA').format('h:mmA');
      }
      let portionCartSize = Math.max.apply(Math, this.orderModel.cartInfo.map(function (o) { return o.portionSize; }));
      let portionComboSize = Math.max.apply(Math, this.orderModel.cartcomboInfo.map(function (o) { return o.portionSize; }));
      let portionMealPrepSize = Math.max.apply(Math, this.orderModel.cartMealPrepInfo.map(function (o) { return o.portionSize; }));
      let portionDuration = this.getPortionDuration();
      const fromTimeModel = {
        ToTime: selectedTime,
        PortionDuration: portionDuration,
      }
      this.manageOrderService.getPortionFromTime(fromTimeModel).subscribe((result) => {
        this.orderFromTime = result?.data;
      });
      const model = {
        ScheduleDate: moment(this.selectedDate).format('YYYY-MM-DD'),
        FromTime: this.orderFromTime,
        ToTime: selectedTime,
        OrderId: null,
        GenieId: this.genieId,
        PortionDuration: portionDuration,
      };
      this.manageOrderService.validateTimeSlot(model).subscribe((result) => {
        if (result?.data?.isScheduleConflict) {
          this._alertService.error('Selected slot is booked or freezed');
          this.showDishList = false;
        } else if (result?.data?.isBookedSlotPassedOut) {
          this._alertService.error(
            'Genie is no longer available, Please select another date'
          );
          this.showDishList = false;
        } else {
          this.showDishList = true;
          if (this.selectedMin?.id == '30') {
            selectedTime = moment(this.selectedHour.id, 'h:mmA')
              .add(Number(this.selectedMin.id), 'minutes')
              .format('h:mmA');
          } else {
            selectedTime = moment(this.selectedHour.id, 'h:mmA').format(
              'h:mmA'
            );
          }
          this.orderModel.cartHeaderInfo.AvaliablityId =
            Guid.create().toString();

          this.orderModel.cartHeaderInfo.ToTime = selectedTime;
          this.orderModel.cartHeaderInfo.FromTime = this.orderFromTime;
        }
      });
    }
  }
  getMenuItemList(genieId) {
    this.manageOrderService.getGenieDishList(genieId).subscribe((result) => {
      result?.data?.map((obj) => {
        obj.added = false;
        obj.portionsize = null;
        obj.price = 0;
        return obj;
      });
      this.genieMenuList = result?.data;
    });
  }
  getGenieCombo(genieId: any): void {
    this.manageOrderService.getGenieCombo(genieId).subscribe((result) => {
      result?.data?.map((obj) => {
        obj.portionSize = null;
        return obj;
      });
      this.comboCollection = result?.data;
    });
  }
  getGenieMealPreps(genieId: any): void {
    const payload = {
      genieId: this.genieId,
      orderId: null,
      cartId: null,
      statusId: 4,
    };
    this.mealPrepService
      .getMealPrepListByGenieId(payload)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe({
        next: (res) => {
          if (res && res.data) {
            this.mealPrepCollection = res.data;
            this.mealPrepCollection.map((obj) => {
              obj.added = false;
              obj.portionsize = null;
              obj.price = 0;
              if (obj.mealPrepPortionPriceJson) {
                obj.mealPrepPortionPriceJson.sort((a, b) => a.portion - b.portion);
              }
              return obj;
            });
          }
        },
        error: (error) => {
          return;
        },
      });
  }
  genieChange() {
    let genie = this.genieList.find((x) => x.genieId == this.selectedGenie);
    this.orderModel.cartHeaderInfo.GenieName = genie.fullName;
    this.orderModel.cartHeaderInfo.GenieId = genie.genieId;
    this.orderModel.cartHeaderInfo.GenieEmail = genie.email;
    this.orderModel.cartHeaderInfo.GeniePhoneNumber = genie.phoneNumber;
    this.orderModel.cartHeaderInfo.GenieImage = genie.imagePath;
    this.genieId = this.selectedGenie;
    this.comboId = null;
    this.calculationModel.genieId = genie.genieId;
    this.calculationModel.genieName = genie.fullName;
    this.getAvaliablity(this.genieId);
    this.getMenuItemList(this.genieId);
    this.getGenieCombo(this.genieId);
    this.getGenieMealPreps(this.genieId);
    this.GetMinimumOrderValue();
    this.changeGenieInfo();
    this.getServiceStyle();
  }
  changeGenieInfo() {
    this.datePickerInitialized = false;
    this.selectedDate = '';
    this.selectedSlot = '';
    this.orderModel.cartInfo = [];
    this.orderModel.cartcomboInfo = [];
    this.orderModel.cartMealPrepInfo = [];
  }
  createCustomer() {
    this.hasCreateCustomerVisible = true;
  }

  closeAsideComponent(event): void {
    this.hasCreateCustomerVisible = event.isColse;
    this.hasCreateCustomerAddressVisible = event.isColse;
    if (event.newCustomerId != Guid.EMPTY) {
      this.orderModel.customerId = event.newCustomerId;
      this.getCustomerDetail(this.orderModel.customerId);
    }
    document.body.classList.remove('overflow-hidden');
  }
  closeAddressAsideComponent(event): void {
    if (event.apiCalled) {
      this.isAddressAdded = true;
      this.getCustomerAddress(this.orderModel.customerId);
    }
    this.hasCreateCustomerAddressVisible = event.isColse;
    document.body.classList.remove('overflow-hidden');
  }

  createCustomerAddress() {
    //assign userId here
    this.hasCreateCustomerAddressVisible = true;
  }
  trackByFn(item: any) {
    return item;
  }

  clearItem(): void {
    this.customer = null;
    this.customerProfile = null;
    this.selectedAddress = null;
    this.selectedGenie = '';
    this.datePickerInitialized = false;
    this.selectedDate = '';
    this.selectedSlot = '';
    this.orderModel.cartInfo = [];
    this.orderModel.cartcomboInfo = [];
    this.orderModel.cartMealPrepInfo = [];
    this.serviceStylePortion = 0;
  }
  toggleInstruction(item: any) {
    this.instructiondishid =
      this.instructiondishid == item.dishId ? null : item.dishId;
    this.instructionComboCategoryId = item.ComboCategoryId;
  }
  // TOGGLE INSTRUCTION ITEM
  toggleAddInstruction(index): void {
    if (this.isInstructionVisibleIndex === index) {
      this.isInstructionVisibleIndex = -1;
    } else {
      this.isInstructionVisibleIndex = index;
    }
  }

  getTipConfiguration() {
    var model = {
      StatusId: true,
    };
    this.manageOrderService.getTipConfiguration().subscribe((result) => {
      this.tipCollection = result?.data;
    });
  }

  onChangeTipValue(event: any): void {
    let val = event.target.value;
    if (event.target.checked) {
      this.checkedTipValue = val;
      this.orderModel.tipAmount = val;
      this.tipAmount = calucateTipAmount(this.checkedTipValue, this.orderModel?.amount + this.serviceStyleTotal, 0);
    } else {
      this.checkedTipValue = 0;
      this.orderModel.tipAmount = 0;
    }
    this.otherTipValue = null;
    this.sharedService.setTipValue(this.orderModel.tipAmount);
  }

  onChangeOtherTipValue(value: any) {
    const val = this.checkInputValue(Number(value));
    if (val > 0) {
      this.otherTipValue = val;
      this.orderModel.tipAmount = val;
      this.tipAmount = calucateTipAmount(this.otherTipValue, this.orderModel?.amount + this.serviceStyleTotal, 0);
    } else {
      this.otherTipValue = null;
      this.orderModel.tipAmount = 0;
    }
    this.checkedTipValue = 0;
    this.sharedService.setTipValue(this.orderModel.tipAmount);
  }

  closeCheckoutComponent(event): void {
    if (event.apiCalled) {
    }
    this.hasProceedToCheckout = false;
  }

  proceedToCheckout() {
    if (
      this.checkDieatryInstructionMandate &&
      !this.dietaryCollection.find((x: any) => x.isSelected === true)
    ) {
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: 'Please add dietary instruction or you can skip this by selecting No.',
        allowOutsideClick: false,
        allowEscapeKey: false,
      }).then((res) => {
        return;
      });
      return;
    } else if (
      this.checkDieatryInstructionMandate &&
      this.dietaryCollection.find(
        (x: any) =>
          x.name == 'other' &&
          x.isSelected == true &&
          (x.otherDescription == null || x.otherDescription == '')
      )
    ) {
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: 'Please add dietary instruction for other option.',
        allowOutsideClick: false,
        allowEscapeKey: false,
      }).then((res) => {
        return;
      });
      return;
    } else {
      this.orderModel.isDietaryAccepted = this.isDietary;
      this.orderModel.dietaryRestrictionCollection = this.isDietary
        ? this.dietaryCollection
        : null;
    }

    if (this.orderModel.amount < this.minimumOrderValue) {
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text:
          'Minimum order value should be equal or greater than $' +
          this.minimumOrderValue +
          '.00',
        allowOutsideClick: false,
        allowEscapeKey: false,
      }).then((result) => {
        return;
      });
      return;
    } else {
      if (!this.orderModel.cartHeaderInfo.AvaliablityDate) {
        this._alertService.error('Please select date');

        return;
      }
      if (
        !this.orderModel.cartHeaderInfo.ToTime ||
        !this.orderModel.cartHeaderInfo.FromTime
      ) {
        this._alertService.error('Please select time');
        return;
      }
      //if (this.orderModel.tipAmount > 0) {
      //  this.tipOtherValueUpdate.next(0);
      //}
      if (
        this.orderModel.cartInfo?.length > 0 ||
        this.orderModel.cartcomboInfo?.length > 0
      ) {
        if (this.isServicePortionNotAdded) {
          Swal.fire({
            icon: 'error',
            title: 'Oops...',
            text: 'Service style portion is required.',
            allowOutsideClick: false,
            allowEscapeKey: false,
          }).then((result) => {
            //this.isSubmitButtonDisabled = false;
            return;
          });
          return;
        }
        if (this.isPortionNotInRange) {
          Swal.fire({
            icon: 'error',
            title: 'Oops...',
            text: 'Service style portion should be between 2 to 50.',
            allowOutsideClick: false,
            allowEscapeKey: false,
          }).then((result) => {
            //this.isSubmitButtonDisabled = false;
            return;
          });
          return;
        }
      }
      this.calculationModel.orderTotalAmount = this.orderModel.amount;
      this.hasProceedToCheckout = true;
    }
  }

  openMenuTypeContainer(type: number): void {
    this.activeMenuType = type;
    this.searchTerm = '';
  }

  openComboDishes(item: any): void {
    //this.calculateServiceStylePrice();
    if (item.portionSize) {
      this.comboId = this.comboId != item.comboId ? item.comboId : null;
    } else {
      this._alertService.error('Please select Portion of combo');
    }
  }

  toggleCollapesible(index: number): void {
    this.collapesSection = this.collapesSection != index ? index : -1;
  }

  checkeventcmbo(isChecked, combo, category, dishId) {
    this.comboCategoryModel = [];
    if (isChecked.currentTarget.checked) {
      const selectedItem = category.comboViewDishesDto.filter(
        (x) => x.isAlreadyInCart
      );
      const setIsExtraCost = category.comboViewDishesDto.find(
        (x) => x.dishId === dishId
      );
      if (selectedItem.length > category.noOfItemAllowed) {
        setIsExtraCost.isExtraCost = true;
        setIsExtraCost.isAlreadyInCart = true;
      } else {
        setIsExtraCost.isAlreadyInCart = true;
      }
      let model = {
        cuisineName: null,
        discountPrice: 0,
        id: Guid.EMPTY,
        imagePath: combo.bannerImagePath,
        instructionNote: '',
        menuItemId: combo.comboId,
        menuItemName: combo.comboName,
        itemTypeId: 3,
        portionSize: combo.portionSize,
        price: combo.price,
        //price: combo?.portionPriceJson.find(x => x.portion == combo.selectedPortion)?.price,
        portionPriceJson: combo?.portionPriceJson,
        createdOn: new Date(),
        finalPrice: 0,
        comboItemDetail: [],
      };
      let selectedCombo = {
        itemTypeId: 3,
        id: combo.comboId,
        itemName: combo.comboName,
        amount: combo.price,
      };
      const itemIndex = this.calculationModel.cartItems.findIndex(cartItem => cartItem.id === selectedCombo.id);
      if (itemIndex !== -1) {
        this.calculationModel.cartItems[itemIndex] = selectedCombo;
      } else {
        this.calculationModel.cartItems.push(selectedCombo);
      }
      combo.comboViewCategoriesDto.forEach((category) => {
        category.comboViewDishesDto.forEach((dish) => {
          if (dish.isAlreadyInCart) {
            var dishCollection = {
              dishImage: dish.dishImage,
              dishName: dish.dishName,
              isExtraCost: dish.isExtraCost,
              dishId: dish.dishId,
              instruction: dish.instruction,
              price: dish.price,
              showPrice: dish.price * combo.portionSize,
              categoryId: category.categoryId,
              categoryName: category.categoryName,
              CartItemId: Guid.EMPTY,
              ComboCategoryId: category.comboCateogryId,
            };
            model.comboItemDetail.push(dishCollection);
          }
        });
      });

      if (
        selectedItem.length == category.noOfItemAllowed &&
        category.price == 0
      ) {
        category.comboViewDishesDto.forEach((dish) => {
          if (!dish.isAlreadyInCart) {
            dish.isDisabled = true;
          }
        });
      }
      const isComboExists = this.orderModel.cartcomboInfo.find(
        (x) => x.menuItemId == combo.comboId
      );

      //model.price = 0;
      if (isComboExists == null) {
        this.serviceComboPortion = [];
        model.finalPrice = 0;
        this.orderModel.cartcomboInfo.push(model);
        this.orderModel.cartcomboInfo.forEach((x) => {
          this.serviceComboPortion.push(x.portionSize);
        });
        /*this.serviceComboPortion.push(selectedPortion.portion);*/
        const sum = this.serviceComboPortion.reduce(
          (acc, value) => acc + value,
          0
        );
        if (sum != 0) {
          this.ServiceComboPortion = sum;
        } else {
          this.ServiceComboPortion = 0;
        }
        /*}*/
        var finalComboPrice = model.comboItemDetail.filter(
          (x) => x.isExtraCost
        );
        finalComboPrice.forEach((x) => {
          model.finalPrice = model.finalPrice + model.price + x.showPrice;
        });
        model.finalPrice = model.finalPrice + combo.price; //- amit
        // model.finalPrice = model.finalPrice + (combo?.portionPriceJson.find(x => x.portion == combo.selectedPortion)?.price);
        if (this.selectedDate) {
          this.getSlots();
        }
        //this.getAvaliablity(this.genieId);
      } else {
        const existingCombo = this.orderModel.cartcomboInfo.find(
          (x) => x.menuItemId == combo.comboId
        );
        existingCombo.finalPrice = 0;
        let isExtraPrice = false;
        existingCombo.comboItemDetail = [];
        existingCombo.comboItemDetail = model.comboItemDetail;
        combo.comboViewCategoriesDto.forEach((category) => {
          category.comboViewDishesDto.forEach((dish) => {
            if (dish.isExtraCost) {
              existingCombo.finalPrice =
                existingCombo.finalPrice + dish.price * combo.portionSize;
              isExtraPrice = true;
            }
          });
        });
        if (isExtraPrice) {
          existingCombo.finalPrice = existingCombo.finalPrice + combo.price; //- amit * combo.portionSize
          // existingCombo.finalPrice = existingCombo.finalPrice + (combo?.portionPriceJson.find(x => x.portion == combo.selectedPortion)?.price);
        } else if (!isExtraPrice) {
          existingCombo.finalPrice = existingCombo.finalPrice + combo.price; //- amit
          // existingCombo.finalPrice = existingCombo.finalPrice + (combo?.portionPriceJson.find(x => x.portion == combo.selectedPortion)?.price);
        }
      }
    } else {
      category.comboViewDishesDto.forEach((item: any) => {
        item.isDisabled = false;
      });

      let finalPrice = 0;
      const setIsExtraCost = category.comboViewDishesDto.find(
        (x) =>
          x.dishId === dishId && x.comboCategoryId == category.comboCateogryId
      ); //Search
      const selectedItem = category.comboViewDishesDto.filter(
        (x) => x.isAlreadyInCart
      );
      if (setIsExtraCost) {
        setIsExtraCost.isExtraCost = false;
        setIsExtraCost.isAlreadyInCart = false;
      }
      if (category.noOfItemAllowed == selectedItem.length) {
        category.comboViewDishesDto.forEach((dish) => {
          dish.isExtraCost = false;
        });
      }
      let existingCombo = this.orderModel.cartcomboInfo.find(
        (x) => x.menuItemId == combo.comboId
      );
      // existingCombo.comboItemDetail = existingCombo.comboItemDetail.filter(x => x.dishId != dishId || x.ComboCategoryId == category.comboCateogryId);//&& x.comboCateogryId == category.comboCateogryId ////Search
      const findIndex = existingCombo.comboItemDetail.findIndex(
        (x) =>
          x.dishId == dishId && x.ComboCategoryId == category.comboCateogryId
      );
      existingCombo.comboItemDetail.splice(findIndex, 1);
      if (existingCombo.comboItemDetail.length == 0) {
        this.orderModel.cartcomboInfo = this.orderModel.cartcomboInfo.filter(
          (x) => x.menuItemId != combo.comboId
        );
      }
      existingCombo.finalPrice = 0;
      let existingCategory = existingCombo.comboItemDetail.filter(
        (x) => x.categoryId == category.categoryId
      );
      if (category.noOfItemAllowed == existingCategory.length) {
        existingCategory.filter((dish) => {
          dish.isExtraCost = false;
        });
      }
      existingCombo.comboItemDetail.forEach((dish) => {
        if (dish.isExtraCost) {
          finalPrice = finalPrice + dish.price * existingCombo.portionSize;
        }
      });
      existingCombo.finalPrice = existingCombo.price + finalPrice; // * existingCombo.price
    }
    //this.getAvaliablity(this.orderModel.cartHeaderInfo.GenieId);
    let totalAmount = 0;
    if (this.orderModel && this.orderModel.cartInfo.length > 0) {
      this.orderModel.cartInfo.forEach((x) => {
        totalAmount += x.price;
      });
      this.orderModel.amount = totalAmount;
    }
    if (this.orderModel && this.orderModel.cartMealPrepInfo.length > 0) {
      this.orderModel.cartMealPrepInfo.forEach((x) => {
        totalAmount += x.price;
      });
      this.orderModel.amount = totalAmount;
    }
    if (this.orderModel && this.orderModel.cartcomboInfo.length > 0) {
      this.orderModel.cartcomboInfo.forEach((x) => {
        totalAmount += x.finalPrice;
      });
      this.orderModel.amount = totalAmount;
    }
    let addedItem = this.orderModel.cartcomboInfo.find(
      (x) => x.menuItemId == combo.comboId
    );
    if (addedItem != null) {
      let existing = this.comboCollection.find(
        (x) => x.comboId == combo.comboId
      );
      existing.itemAdded = true;
    } else {
      let existing = this.comboCollection.find(
        (x) => x.comboId == combo.comboId
      );
      existing.itemAdded = false;
    }
    this.orderModel.cartcomboInfo.forEach((combo) => {
      this.comboCategoryModel = [];
      combo.comboItemDetail.forEach((item) => {
        var model = {
          ComboCategoryId: item.ComboCategoryId,
          categoryId: item.categoryId,
          categoryName: item.categoryName,
          comboItem: [],
        };
        const categoryExist = this.comboCategoryModel.find(
          (x) => x.categoryId == model.categoryId
        );
        if (categoryExist == null) {
          model.comboItem = combo.comboItemDetail.filter(
            (x) => x.categoryId == model.categoryId
          );
          this.comboCategoryModel.push(model);
        } else {
          var alreadyExist = this.comboCategoryModel.find(
            (x) => x.categoryId == model.categoryId
          );
          if (alreadyExist != null) {
            alreadyExist.comboItem = combo.comboItemDetail.filter(
              (x) => x.categoryId == model.categoryId
            );
          }
        }
      });
      combo.comboCategoryList = this.comboCategoryModel;
    });

    this.calculateServiceStylePrice();
  }
  removeCombo(comboId) {
    let removed = false;
    this.orderModel.cartcomboInfo = this.orderModel.cartcomboInfo.filter(
      (x) => x.menuItemId != comboId
    );
    let comboDetail = this.comboCollection.find((x) => x.comboId == comboId);
    const removedPortion = comboDetail.portionSize;
    comboDetail.comboViewCategoriesDto.forEach((category) => {
      category.comboViewDishesDto.forEach((dish) => {
        dish.isAlreadyInCart = false;
        dish.isExtraCost = false;
      });
    });
    let totalAmount = 0;

    this.serviceComboPortion = this.serviceComboPortion.filter((item) => {
      if (!removed && item === removedPortion) {
        removed = true;
        return false;
      }
      return true;
    });
    if (this.serviceComboPortion.length > 0) {
      this.ServiceComboPortion = this.serviceComboPortion.reduce(
        (acc, value) => acc + value,
        0
      );
    } else {
      this.ServiceComboPortion = 0;
    }
    if (this.orderModel && this.orderModel.cartInfo.length > 0) {
      this.orderModel.cartInfo.forEach((x) => {
        totalAmount += x.price;
      });
      this.orderModel.amount = totalAmount;
    }
    if (this.orderModel && this.orderModel.cartMealPrepInfo.length > 0) {
      this.orderModel.cartMealPrepInfo.forEach((x) => {
        totalAmount += x.price;
      });
      this.orderModel.amount = totalAmount;
    }
    if (this.orderModel && this.orderModel.cartcomboInfo.length > 0) {
      this.orderModel.cartcomboInfo.forEach((x) => {
        totalAmount += x.finalPrice;
      });
      this.orderModel.amount = totalAmount;
    }
    let addedItem = this.comboCollection.find((x) => x.comboId == comboId);
    if (addedItem != null) {
      addedItem.itemAdded = false;
    }
    this.calculationModel.cartItems = this.calculationModel.cartItems.filter(x => x.id !== comboId);
    this.calculateServiceStylePrice();
    this.resetComboPortions();
  }

  resetComboPortions(): void {
    if (!this.orderModel.cartcomboInfo.length) {
      this.comboCollection.forEach((x: any) => {
        x.portionSize = null;
      })
    } else {
      this.comboCollection.forEach((x: any) => {
        const find = this.orderModel.cartcomboInfo.find((y: any) => x.comboId === y.menuItemId);
        if (!find){
          x.portionSize = null
        }
      })
    }
  }

  onToggleDietaryForm(toggle): void {
    if (toggle == true) {
      this.checkDieatryInstructionMandate = this.isDietary;
    }
    if (toggle == false) {
      this.checkDieatryInstructionMandate = this.isDietary;
    }
  }
  onDietaryChange(event: any, item: any): void {
    if (item.name != 'other') {
      //this.setDietary(item);
      this.isDietaryDataAdded = true;
    }
  }

  setDietary(item: any): any {
    this.manageOrderService
      .setDietaryForUser(item, this.orderModel.customerId)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        if (res?.data) {
          this.dietaryData = item;
        }
      });
  }

  onOtherValueChange(value): void {
    this.otherDietaryValue.next(value);
  }

  InputPortion(portion) {
    if (portion >= 2 && portion <= 50) {
      this.inputcall = true;
      this.serviceStylePortion = portion;
      this.orderModel.serviceStylePortion = this.serviceStylePortion;
      this.serviceStyleTotal =
        this.selectedServiceStyle?.servicePrice * this.serviceStylePortion;
      this.orderModel.serviceStyleAmount = this.serviceStyleTotal;
      this.datePickerInitialized = false;
      this.selectedDate = '';
      this.orderModel.cartHeaderInfo.AvaliablityDate = '';
      this.orderModel.cartHeaderInfo.ToTime = '';
      this.orderModel.cartHeaderInfo.FromTime = '';
      if (this.selectedDate) {
        this.getSlots();
      }
      this.getAvaliablity(this.genieId);
      this.isServicePortionNotAdded = false;
      this.isPortionNotInRange = false;
      this.editModeServiceStyle = false;
    } else if (portion == '') {
      this.isServicePortionNotAdded = true;
      this.isPortionNotInRange = false;
    } else {
      this.isPortionNotInRange = true;
      this.isServicePortionNotAdded = false;
    }
    /*   this.inputcall = false;*/
  }

  calculateServiceStylePrice() {
    if (
      this.inputcall == true &&
      this.serviceStylePortion >= 2 &&
      this.serviceStylePortion <= 50
    ) {
      this.serviceStylePortion;
    } else if (this.ServiceComboPortion != 0 || this.ServiceItemPortion != 0) {
      this.serviceStylePortion =
        this.ServiceComboPortion + this.ServiceItemPortion;
    }
    this.id = this.selectedServiceStyle?.id;
    this.serviceType = this.selectedServiceStyle?.serviceType;
    this.serviceStylePrice = this.selectedServiceStyle?.servicePrice;
    this.serviceStylePortion = this.serviceStylePortion;
    this.serviceStyleTotal =
      Number(this.serviceStylePrice) * this.serviceStylePortion;
    this.orderModel.serviceStyleAmount = this.serviceStyleTotal;
    this.orderModel.serviceTypeId = this.id;
    this.orderModel.serviceStylePortion = this.serviceStylePortion;
    this.datePickerInitialized = false;
    this.showDishList = false;
    this.selectedDate = '';
    this.orderModel.cartHeaderInfo.AvaliablityDate = '';
    this.orderModel.cartHeaderInfo.ToTime = '';
    this.orderModel.cartHeaderInfo.FromTime = '';
    if (this.selectedDate) {
      this.getSlots();
    }
    this.getAvaliablity(this.genieId);
    this.resetSelectedServiceStyle();
  }

  resetSelectedServiceStyle(): void {
    if (!this.orderModel?.cartcomboInfo?.length && !this.orderModel?.cartInfo?.length) {
      this.serviceStylePortion = 2;
      this.serviceStyleTotal = 0;
      this.orderModel.serviceStyleAmount = 0
      this.orderModel.serviceStylePortion = 0;
      this.selectedServiceStyle = this.serviceStylelist[0];
    }
  }

  editService(event: boolean) {
    this.editModeServiceStyle = event;
  }

  closeEditServicePortion() {
    this.editModeServiceStyle = false;
    this.serviceStyleTotal = this.orderModel.serviceStyleAmount;
    this.serviceStylePortion = this.orderModel.serviceStylePortion;
    this.isServicePortionNotAdded = false;
    this.isPortionNotInRange = false;
  }

  //getMaxOfPortionSize(): number {
  //  if (this.orderModel) {
  //    if (
  //      this.orderModel.cartcomboInfo &&
  //      this.orderModel.cartcomboInfo.length > 0 &&
  //      this.orderModel.cartInfo &&
  //      this.orderModel.cartInfo.length > 0
  //    ) {
  //      let maxIndexCombo = 0;
  //      for (let i = 1; i < this.orderModel.cartcomboInfo.length; i++) {
  //        if (
  //          this.orderModel.cartcomboInfo[i].portionSize >
  //          this.orderModel.cartcomboInfo[maxIndexCombo].portionSize
  //        ) {
  //          maxIndexCombo = i;
  //        }
  //      }

  //      let maxIndexCart = 0;
  //      for (let i = 1; i < this.orderModel.cartInfo.length; i++) {
  //        if (
  //          this.orderModel.cartInfo[i].portionSize >
  //          this.orderModel.cartInfo[maxIndexCart].portionSize
  //        ) {
  //          maxIndexCart = i;
  //        }
  //      }

  //      const maxPortionCombo =
  //        this.orderModel.cartcomboInfo[maxIndexCombo].portionSize;
  //      const maxPortionCart =
  //        this.orderModel.cartInfo[maxIndexCart].portionSize;

  //      if (maxPortionCombo > maxPortionCart) {
  //        this.selectedPortionSize =
  //          this.orderModel.cartcomboInfo[maxIndexCombo];
  //      } else {
  //        this.selectedPortionSize = this.orderModel.cartInfo[maxIndexCart];
  //      }

  //      return Math.max(maxPortionCombo, maxPortionCart);
  //    } else if (
  //      this.orderModel.cartcomboInfo &&
  //      this.orderModel.cartcomboInfo.length > 0
  //    ) {
  //      let maxIndex = 0;
  //      for (let i = 1; i < this.orderModel.cartcomboInfo.length; i++) {
  //        if (
  //          this.orderModel.cartcomboInfo[i].portionSize >
  //          this.orderModel.cartcomboInfo[maxIndex].portionSize
  //        ) {
  //          maxIndex = i;
  //        }
  //      }
  //      const maxPortion = this.orderModel.cartcomboInfo[maxIndex].portionSize;
  //      this.selectedPortionSize = this.orderModel.cartcomboInfo[maxIndex];
  //      return maxPortion ?? 0;
  //    } else if (
  //      this.orderModel.cartInfo &&
  //      this.orderModel.cartInfo.length > 0
  //    ) {
  //      let maxIndex = 0;
  //      for (let i = 1; i < this.orderModel.cartInfo.length; i++) {
  //        if (
  //          this.orderModel.cartInfo[i].portionSize >
  //          this.orderModel.cartInfo[maxIndex].portionSize
  //        ) {
  //          maxIndex = i;
  //        }
  //      }
  //      const maxPortion = this.orderModel.cartInfo[maxIndex].portionSize;
  //      this.selectedPortionSize = this.orderModel.cartInfo[maxIndex];
  //      return maxPortion ?? 0;
  //    }
  //  }
  //  // Return 0 if orderModel is undefined or if both cartcomboInfo and cartInfo are empty
  //  return 0;
  //}

  // ON DESTROY EVENT

  checkInputValue(value: number): number {
    let val = 0;
    if (value > 100) {
      val = 100;
    } else if (value === 0) {
      val = 0;
    } else {
      val = value;
    }
    return val;
  }

  ngOnDestroy(): void {
    this.datePickerInitialized = false
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }
}
