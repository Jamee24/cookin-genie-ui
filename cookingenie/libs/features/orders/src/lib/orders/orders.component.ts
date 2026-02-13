import { Component, OnDestroy, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AddToCartItem, CHECKBOX_STATES, Cart, CartItemType, CartService, DEFAULT_DATE_ISO, DEFAULT_DATE_MONTH_DAY_YEAR, DefaultPageSize, EMPTY_GUID, FadeInAnimation, IOrderListItem, LocalStorageService, OrderService, OrderStatusType, IOrderType, OrderType, OverlayService, OverlayType, PagingModel, ReOrderPayload, SlideUpDownAnimation, TokenService, IOrderStatus, IOrderDate, SignalHubService } from '@cookingenie/utility';
import { Subject, takeUntil, timer } from 'rxjs';
import { OrderedGenies, OrdersPayload } from '../orders.interface';
import { FormBuilder, FormGroup } from '@angular/forms';
import { format, subDays } from 'date-fns';
import { Store, select } from '@ngrx/store';
import { getCart, selectCart, selectSelectedOrderFilters, selectUserData, setOrderByDateFilter, setOrderStatusFilter, setOrderTypeFilter } from '@cookingenie/data-store';
import { SpinnerService } from '@cookingenie/ui/spinner';
import { ToastrService } from '@cookingenie/toastr';

@Component({
  selector: 'cg-orders',
  templateUrl: './orders.component.html',
  styleUrls: ['./orders.component.scss'],
  animations: [SlideUpDownAnimation, FadeInAnimation],
})
export class OrdersComponent implements OnInit, OnDestroy {

  private orderService = inject(OrderService);
  private tokenService = inject(TokenService);
  public ordersPayload = {} as OrdersPayload;
  public pagingModel = {} as PagingModel;
  public totalRecords = 0;
  public orderStatusType = OrderStatusType;
  public orderType = OrderType;
  public showFilters = false;
  public isCalendarDropdownVisible = false;
  public orderList = [];
  public showSkeletonLoader = true;
  public filterGenies: OrderedGenies[] = [];
  public filterForms!: FormGroup;
  public customerId = '';
  private ngUnsubscribe$ = new Subject();

  public filterOrderStatusList: IOrderStatus[] = [];
  public filterOrderItemTypeList: IOrderType[] = [];
  public filterOrderByDateList: IOrderDate[] = [];
  public orderStatusAllOptionInItState = CHECKBOX_STATES.Indeterminate;
  public orderTypeAllOptionInItState = CHECKBOX_STATES.Checked;
  public selectedFilterByDateOption: any = null;
  public resetFilterByDate = false;
  public filterCount = 0;
  public isFilterApplied = false;
  public isFilterSearchClicked = false;
  public cart: Cart | null = null;
  public reorderItemData = {} as IOrderListItem;
  public isSwapGenie = false;
  public isOverrideCart = false;
  public overrideMessage = '';
  public reorderDateTime = { date: '', time: '' }

  constructor(
    private router: Router,
    private fb: FormBuilder,
    private store$: Store,
    private spinnerService: SpinnerService,
    private overlayService: OverlayService,
    private alertService: ToastrService,
    private cartService: CartService,
    private localStorageService: LocalStorageService,
    private _hubServices: SignalHubService
  ) { }

  ngOnInit(): void {
    this._hubServices.getResponse()
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe(res => {
        if (res) {
          this.getAllOrders();
        }
      });
    this.store$.select(selectSelectedOrderFilters).subscribe({
      next: (selectedFilters) => {
        this.filterOrderStatusList = selectedFilters.orderStatus;
        this.filterOrderItemTypeList = selectedFilters.orderType;
        this.filterOrderByDateList = selectedFilters.orderDate;
      }
    });
    this.addYearsToDateFilter();
    this.creatingPayload();
    const dateItemFound = this.filterOrderByDateList.find(a => a.checked);
    if (dateItemFound) {
      this.selectedFilterByDateOption = dateItemFound.value;
      this.filterSearch();
    }
    this.ininFilterForm();
    this.getLoggedInUserDetail();

    this.store$.pipe(select(selectUserData))
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe(res => {
        if (res) {
          this.customerId = res.userId;
        }
      });

    this.store$.select(selectCart)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe({
        next: cart => {
          this.cart = cart;
        }
      })

    this.overlayService.reorderCartUpdateStream
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe({
        next: res => {
          if (res) {
            this.reorderDateTime.date = res.date;
            this.reorderDateTime.time = res.time;
            this.onReorder();
          }
        }
      })
  }

  addYearsToDateFilter() {
    const currentYear = new Date().getFullYear();
    const times = 3;
    const updatedFilterOrderByDateList = [...this.filterOrderByDateList];
    const yearsAlreadyAdded = updatedFilterOrderByDateList.some(date => date.type === 'year');
    if (!yearsAlreadyAdded) {
      for (let i = 0; i < times; i++) {
        const obj = { label: (currentYear - i).toString(), value: currentYear - i, type: 'year', checked: false, disable: false };
        updatedFilterOrderByDateList.push(obj);
      }
      this.filterOrderByDateList = updatedFilterOrderByDateList;
    }
  }

  creatingPayload() {
    this.ordersPayload.page = 1;
    this.ordersPayload.perPage = DefaultPageSize;
    this.ordersPayload.orderStatus = 0;
    this.ordersPayload.itemType = this.getItemTypeIds();
    this.ordersPayload.orderStatusIds = this.getStatusIds();
    this.ordersPayload.startDate = '';
    this.ordersPayload.endDate = '';
    this.pagingModel.currentPage = 1;
    this.pagingModel.totalRecords = 0;
    this.pagingModel.pageSize = DefaultPageSize;
  }

  ininFilterForm(): void {
    this.filterForms = this.fb.group({
      orderDate: [null],
      orderNo: [null],
      genieId: [null]
    })
  }

  getLoggedInUserDetail(): void {
    if (this.tokenService.exists()) {
      this.getAllOrders();
    }
  }

  getStatusIds() {
    return this.filterOrderStatusList.filter(x => x.checked).map(x => x.value);
  }

  getItemTypeIds() {
    return this.filterOrderItemTypeList.filter(x => x.checked).map(x => x.value);
  }

  getFilterCount(): void {
    let count = 0;
    if (this.ordersPayload.itemType.length > 0) {
      count += 1;
    }
    if (this.ordersPayload.orderStatusIds.length > 0) {
      count += 1;
    }
    if (this.ordersPayload.startDate) {
      count += 1;
    }
    this.filterCount = count;
  }

  getAllOrders(): void {
    this.getFilterCount();
    this.orderService.getAllOrder(this.ordersPayload)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe(res => {
        this.spinnerService.hideSpinner();
        if (res && res.data) {
          this.orderList = res.data.collection;
          this.totalRecords = res.data.pagingModel.totalRecords;
          timer(200).subscribe(() => this.showSkeletonLoader = false);
        }
      })
  }

  onFilterDropdownClose(): void {
    if (!this.isFilterSearchClicked) {
      this.ordersPayload.orderStatusIds = [];
      this.ordersPayload.itemType = [];
      this.filterOrderStatusList.forEach(a => {
        if (a.checked) {
          this.ordersPayload.orderStatusIds.push(a.value)
        }
      });
      this.filterOrderItemTypeList.forEach(a => {
        if (a.checked) {
          this.ordersPayload.itemType.push(a.value)
        }
      });
      setTimeout(() => {
        const dateItemFound = this.filterOrderByDateList.find(a => a.checked);
        if (dateItemFound) {
          this.selectedFilterByDateOption = dateItemFound.value;
        } else {
          this.selectedFilterByDateOption = null;
        }
      }, 500);
    }
    this.showFilters = false;
    this.resetFilterByDate = false;
    this.isFilterSearchClicked = false;
  }

  onPageChanged(num: number): void {
    this.ordersPayload.page = num;
    this.getAllOrders();
  }

  onFilterRadioChange(event: any): void {
    this.selectedFilterByDateOption = event.value;
  }

  resetFilterDate(): void {
    this.resetFilterByDate = true;
  }

  onFilterOrderStatusChange(event: (string | number)[]): void {
    this.ordersPayload.orderStatusIds = event;
  }

  onFilterOrderTypeChange(event: (string | number)[]): void {
    this.ordersPayload.itemType = event;
  }

  filterSearch(): void {
    this.isFilterApplied = true;
    this.isFilterSearchClicked = true;
    if (this.resetFilterByDate) {
      this.selectedFilterByDateOption = null;
      this.ordersPayload.startDate = '';
      this.ordersPayload.endDate = '';
      this.resetFilterByDate = false;
    } else if (this.selectedFilterByDateOption) {
      const findItem = this.filterOrderByDateList.find(x => x.value === this.selectedFilterByDateOption);
      let startDate = new Date();
      let endDate = new Date();
      if (findItem && findItem.type === 'days') {
        startDate = subDays(endDate, this.selectedFilterByDateOption);
      }
      if (findItem && findItem.type === 'year') {
        startDate = new Date(this.selectedFilterByDateOption, 0, 1, 0, 0, 0);
        endDate = new Date(this.selectedFilterByDateOption, 11, 31, 0, 0, 0);
      }
      this.ordersPayload.startDate = format(startDate, DEFAULT_DATE_ISO);
      this.ordersPayload.endDate = format(endDate, DEFAULT_DATE_ISO);
    }
    this.showFilters = false;
    this.spinnerService.showSpinner();
    this.ordersPayload.page = 1;
    this.getAllOrders();
    this.markListChecked();
    this.isFilterSearchClicked = false;
  }

  markListChecked() {
    const updatedFilterOrderStatusList = this.filterOrderStatusList.map(status => {
      const exists = this.ordersPayload.orderStatusIds.find(id => status.value === id);
      return { ...status, checked: !!exists };
    });
    const updatedFilterOrderItemTypeList = this.filterOrderItemTypeList.map(itemType => {
      const exists = this.ordersPayload.itemType.find(type => itemType.value === type);
      return { ...itemType, checked: !!exists };
    });
    const updatedFilterOrderByDateList = this.filterOrderByDateList.map(date => ({
      ...date,
      checked: date.value === this.selectedFilterByDateOption
    }));
    this.store$.dispatch(setOrderStatusFilter({ orderStatus: updatedFilterOrderStatusList }));
    this.store$.dispatch(setOrderTypeFilter({ orderType: updatedFilterOrderItemTypeList }));
    this.store$.dispatch(setOrderByDateFilter({ orderDate: updatedFilterOrderByDateList }));
  }

  selectDateTime(): void {
    this.overlayService.setOverlay({
      type: OverlayType.TAKE_REORDER_SLOT,
      data: {
        item: {} as AddToCartItem,
        orderData: this.reorderItemData,
        fromChefDetail: false
      }
    });
  }

  onInitReorder(data: IOrderListItem): void {
    if (data) {
      this.reorderItemData = data;
      this.selectDateTime();
    }
  }

  onReorder(isOverride?: boolean): void {
    this.spinnerService.showSpinner();
    const payload: ReOrderPayload = {
      existingCartId: (this.cart && this.cart.id) ? this.cart.id : EMPTY_GUID,
      orderId: this.reorderItemData?.orderId,
    }
    if (isOverride) {
      payload.overrideCart = isOverride;
    }
    this.orderService.ReOrder(payload)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe(result => {
        if (result && result.data) {
          this.overrideMessage = result.data.message;
          if (!result.data.swapGenie && !result.data.overrideCart) {
            if (result.data.cartId && result.data.cartId !== EMPTY_GUID) {
              // this.store$.dispatch(getCart({ cartId: result.data.cartId }));
              this.bookCartSlots(result.data.cartId);
            } else {
              this.alertService.error(result.data.message);
            }
            this.spinnerService.hideSpinner();
            return;
          }
          if (result.data.swapGenie) {
            this.isSwapGenie = true;
            this.spinnerService.hideSpinner();
          }
          if (result.data.overrideCart) {
            this.isOverrideCart = true;
            this.spinnerService.hideSpinner();
          }
        }
      })
  }

  dialogClosed(): void {
    this.isSwapGenie = false;
    this.isOverrideCart = false;
  }

  swapGenie(): void {
    this.isSwapGenie = false;
    if (this.reorderItemData) {
      this.onReorder(true);
    }
  }

  onOverrideCart(): void {
    this.isOverrideCart = false;
    if (this.reorderItemData) {
      this.onReorder(true);
    }
  }

  bookCartSlots(cartId: string): void {
    this.cartService.bookCartSlot({
      avaliablityDate: this.reorderDateTime.date,
      toTime: this.reorderDateTime.time,
      genieId: this.reorderItemData.genieId,
      cartId: cartId,
      portionSize: this.reorderItemData.portionSize,
      itemType: this.getOrderItemType(this.reorderItemData),
    }).subscribe({
      next: success => {
        if (success === 1) {
          this.alertService.success(
            `You have selected ${this.reorderDateTime.time} on ${format(new Date(this.reorderDateTime.date), DEFAULT_DATE_MONTH_DAY_YEAR)}`,
            'Time slot chosen'
          );
          this.localStorageService.saveDataWithoutEncrypt('cartId', cartId);
          this.store$.dispatch(getCart({ cartId: cartId }));
          setTimeout(() => {
            this.router.navigate(['/checkout']);
          }, 500);
        } else {
          this.alertService.error(
            `The selected slot is not available. Please select another slot.`,
            'Slot booking failed'
          );
        }
      }, error: err => {
        this.alertService.error(
          `The selected slot is not available. Please select another slot.`,
          'Slot booking failed'
        );
      }
    });
  }

  private getOrderItemType(item: IOrderListItem): number {
    if (item.dishItemCount > 0) {
      return CartItemType.Dish;
    } else if (item.comboCount > 0) {
      return CartItemType.Combo
    } else if (item.mealPrepItemCount > 0) {
      return CartItemType.MealPrep
    } else {
      return CartItemType.Gift
    }
  }

  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }
}
