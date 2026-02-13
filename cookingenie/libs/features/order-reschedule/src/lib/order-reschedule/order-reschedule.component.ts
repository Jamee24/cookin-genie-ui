import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { SummaryCartAction, SummaryCartActionEvent } from '@cookingenie/card';
import { TagClickEvent } from '@cookingenie/tag';
import { ToastrService } from '@cookingenie/toastr';
import { SpinnerService } from '@cookingenie/ui/spinner';
import { Address, ApiResponse, CalendarAvailability, CalendarSelectionModal, CardsService, CartDishItem, CartItemType, ChefsService, DEFAULT_DATE_MONTH_DAYOFMONTH_YEAR, DEFAULT_DATE_MONTH_DAY_YEAR, DEFAULT_DATE_YEAR_MONTH_DAYS, GenieAvailabilityPayload, IOrderListItem, OrderService, SessionStorageService, TimeSlot, addressType, getFormattedGenieName } from '@cookingenie/utility';
import { addMonths, endOfMonth, format, startOfMonth } from 'date-fns';
import { Subject, finalize, takeUntil } from 'rxjs';

@Component({
  selector: 'cg-order-reschedule',
  templateUrl: './order-reschedule.component.html',
  styleUrls: ['./order-reschedule.component.scss'],
})
export class OrderRescheduleComponent implements OnInit, OnDestroy {

  private orderId = '';
  private orderItemData = {} as IOrderListItem;
  public userAvailabilities: CalendarAvailability[] = [];
  public timeSlots: TimeSlot[] = [];
  public isTimeSlotsLoading = true;
  public selectedDate = new Date() || null;
  public selectedHour: string | number = 0;
  public orderData: any = null;
  public isSummaryLoaded = false;
  public orderDishData: CartDishItem[] = [];
  public selectedAddressId = '';
  public isDisabled = false;
  public monthStartDate = '';
  private selectedFullAddress = '';
  private specialInstruction = '';
  public prevSelectedDate: Date | null = null;
  private ngUnsubscribe$ = new Subject();

  constructor(
    private chefService: ChefsService,
    private orderService: OrderService,
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private sessionStorageService: SessionStorageService,
    private alertService: ToastrService,
    private spinnerService: SpinnerService,
    private cardService: CardsService,
  ) {
    this.activatedRoute.params
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((param: any) => {
        this.orderId = param['orderId'];
      });
  }

  ngOnInit(): void {
    const storageObj = this.sessionStorageService.getData('order_stored_data') ? JSON.parse(this.sessionStorageService.getData('order_stored_data')) : '';
    if (storageObj) {
      this.orderItemData = storageObj;
    } else {
      this.router.navigate(['/user/orders']);
    }
    this.getOrderDetail();
  }

  getOrderDetail(): void {
    this.orderService.GetOrderDetail(this.orderId)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe(res => {
        if (res && res.data) {
          this.orderData = res.data;
          this.selectedDate = res.data.scheduleDate;
          this.selectedFullAddress = this.orderData.customerAddress;
          this.selectedAddressId = this.orderData.addressId;
          this.specialInstruction = this.orderData.addressInstruction;
          this.selectedHour = this.orderData?.toTime;
          this.orderData.itemList.forEach((item: any) => {
            const findIndex = item.portionPriceList.findIndex((x: any) => x.portion == item.portion);
            if (findIndex != -1)
              item.portionPriceList[findIndex].isOrderPortion = true;
          });
          this.orderData.comboItemList.forEach((item: any) => {
            const findIndex = item.portionPriceJson.findIndex((x: any) => x.portion == item.portionSize);
            if (findIndex != -1)
              item.portionPriceJson[findIndex].isOrderPortion = true;
          });
          this.orderData.itemList.map((x: any, index: number) => {
            x.portionPriceJson = x.portionPriceList;
            x.menuItemName = x.itemName;
            x.menuItemId = x.itemId;
            x.cuisineName = x.cusineName;
            x.discountPrice = x.discount;
            x.instructionNote = x.instruction;
            x.imagePath = x.itemImage;
            x.portionSize = x.portion;
          });
          if (this.orderData.mealPrepItemList.length > 0) {
            this.orderData.mealPrepItemList[0].mealPrepPortionPriceJson.map((x: any) => {
              if (x.portion === this.orderData.mealPrepItemList[0].portionSize) {
                x.isOrderPortion = true;
              }
            });
          }
          this.isSummaryLoaded = true;
          this.monthStartDate = format(startOfMonth(new Date(res.data.scheduleDate)), DEFAULT_DATE_YEAR_MONTH_DAYS);
          this.getGenieAvailability(true);
        }
      });
  }

  getGenieAvailability(hasTimeSlots?: boolean): void {
    const payload = {
      genieId: this.orderData.chefId,
      orderId: this.orderId,
      portionSize: this.orderItemData.portionSize,
      itemType: this.getItemType(),
      serviceStyleId: this.orderData.serviceStyleId,
      serviceStylePortion: this.orderData.servicePortion,
      selectedDate: {
        startDate: this.monthStartDate,
        duration: 31
      }
    }
    this.chefService.getGenieAvailableDate(payload, payload.genieId)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe(res => {
        if (res && res.data) {
          this.userAvailabilities = res.data;
          if (hasTimeSlots) {
            this.getTimeSlots();
          }
        }
      });
  }

  getItemType(): number {
    if (this.orderData.itemList.length > 0) {
      return CartItemType.Dish;
    } else if (this.orderData.comboItemList.length > 0) {
      return CartItemType.Combo;
    } else {
      return CartItemType.MealPrep;
    }
  }

  getTimeSlots(): void {
    const payload = {
      scheduleDate: this.selectedDate,
      genieId: this.orderData.chefId,
      orderId: this.orderData.orderId,
      portionSize: this.orderItemData.portionSize,
      itemType: this.getItemType(),
      serviceStyleId: this.orderData.serviceStyleId,
      serviceStylePortion: this.orderData.servicePortion
    }
    this.chefService.getChefsTimeSlots(payload)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe(res => {
        if (res) {
          this.timeSlots = res;
          this.isTimeSlotsLoading = false;
        }
      });
  }

  selectedAddress(address: any) {
    this.validateCoverageAddress(address.value)
  }

  validateCoverageAddress(address: any): void {
    if (address) {
      const oldAddressId = this.selectedAddressId;
      this.chefService.checkGenieCoverageArea(this.orderData.chefId, address.zipCode)
        .pipe(finalize(() => this.spinnerService.hideSpinner()))
        .subscribe({
          next: (res: ApiResponse<boolean>) => {
            this.selectedAddressId = '';
            setTimeout(() => {
              if (res && res.data) {
                this.selectedAddressId = address.addressId;
                if (address.addressLine2) {
                  this.selectedFullAddress = '<strong>' + address.addressType + '</strong> - ' + address.addressLine1 + ', ' + address.addressLine2 + ', ' + address.city + ', ' + address.state + ', ' + address.zipCode;
                }
                else {
                  this.selectedFullAddress = '<strong>' + address.addressType + '</strong> - ' + address.addressLine1 + ', ' + address.city + ', ' + address.state + ', ' + address.zipCode;
                }
                this.specialInstruction = address.specialInstruction;

              } else {
                this.alertService.error(`The selected address is outside the service area for this Genie.`)
                this.selectedAddressId = oldAddressId;
              }
            }, 0);
          },
        });
    }
  }

  onDateSelection(event: CalendarSelectionModal): void {
    if (event) {
      if (this.orderData.tipForGenie) {
        this.checkCardExpiryForTip(event);
      } else {
        this.setSelectedDate(event);
      }
    }
  }

  setSelectedDate(event: CalendarSelectionModal): void {
    this.selectedDate = event.date;
    this.isTimeSlotsLoading = true;
    this.getTimeSlots()
  }

  checkCardExpiryForTip(event: CalendarSelectionModal): void {
    this.prevSelectedDate = null;
    const model = {
      expMonth: this.orderData.cardExpiryMonth,
      expYear: this.orderData.cardExpiryYear,
      orderDate: event.date,
      orderStatus: this.orderData.orderStatusId
    }
    this.cardService.getIsCardExpired(model)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe({
        next: (res) => {
          if (res?.data) {
            this.selectedDate = this.orderData.scheduleDate;
            this.prevSelectedDate = this.orderData.scheduleDate;
          } else {
            this.setSelectedDate(event);
          }
          this.spinnerService.hideSpinner();
        }, error: (err) => {
          if (err?.message?.message) {
            this.alertService.error(`Order rescheduling for ${format(new Date(event.date), DEFAULT_DATE_MONTH_DAYOFMONTH_YEAR)} is not allowed as your card will expire by the time of tip processing.`);
          }
          this.selectedDate = this.orderData.scheduleDate;
          this.prevSelectedDate = this.orderData.scheduleDate;
        }
      });
  }

  onMonthChange(event: Date): void {
    if (event) {
      this.monthStartDate = format(startOfMonth(new Date(event)), DEFAULT_DATE_YEAR_MONTH_DAYS);
      this.getGenieAvailability(false);
    }
  }

  onTimeSlotSelected(data: TagClickEvent): void {
    this.timeSlots.forEach(ts => {
      ts.isSelected = ts.id === data.id;
    });
    this.selectedHour = data.id;
  }

  saveTimeAndLocation() {
    this.isDisabled = true;
    this.spinnerService.showSpinner();
    const validateModel = {
      ScheduleDate: format(new Date(this.selectedDate), DEFAULT_DATE_YEAR_MONTH_DAYS),
      ToTime: this.selectedHour,
      itemType: this.getItemType(),
      PortionSize: this.orderItemData.portionSize,
      OrderId: this.orderId,
      GenieId: this.orderData.chefId,
    }
    this.orderService.validateTimeSlot(validateModel)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe(result => {
        if (!result?.data?.isScheduleConflict) {
          const rescheduleModel = {
            OrderId: this.orderId,
            GenieId: this.orderData.chefId,
            AvaliablityDate: format(new Date(this.selectedDate), DEFAULT_DATE_YEAR_MONTH_DAYS),
            AvaliablityId: this.orderData.avaliablityId,
            ToTime: this.selectedHour,
            PortionSize: this.orderItemData.portionSize,
            addressInfo: {
              address: this.selectedFullAddress,
              addressId: this.selectedAddressId,
              addressInstruction: this.specialInstruction,
            }
          }
          this.orderService.rescheduleOrder(rescheduleModel)
            .pipe(takeUntil(this.ngUnsubscribe$))
            .subscribe(result => {
              if (result?.data) {
                let addressMessage = false;
                let dateMessage = false;
                let timeMessage = false;
                let message = ''
                if (this.selectedAddressId !== this.orderData.addressId) {
                  addressMessage = true;
                }
                if (rescheduleModel.AvaliablityDate !== format(new Date(this.orderData.scheduleDate), DEFAULT_DATE_YEAR_MONTH_DAYS)) {
                  dateMessage = true
                }
                if (rescheduleModel.ToTime !== this.orderData.toTime) {
                  timeMessage = true
                }
                if (addressMessage && (dateMessage || timeMessage)) {
                  message = 'Order updated successfully.';
                } else if (!addressMessage && (dateMessage || timeMessage)) {
                  message = 'Order rescheduled successfully.';
                } else {
                  message = 'Order location updated successfully.'
                }
                this.alertService.success(message);
                this.router.navigate(['/user/orders']);
                this.spinnerService.hideSpinner();
                this.isDisabled = false;
              }
            });
        } else {
          this.alertService.error("Selected timeslot is booked or freezed");
          this.spinnerService.hideSpinner();
          this.isDisabled = false;
        }
      })
  }

  onBack() {
    this.router.navigate(['/user/orders']);
  }

  handleCartChanges(changes: SummaryCartActionEvent): void {
    if (changes.type === SummaryCartAction.VIEW_MENU) {
      this.router.navigate(['/genie', getFormattedGenieName(this.orderData.chefName), this.orderData.chefId]);
    }
  }

  ngOnDestroy(): void {
    this.sessionStorageService.removeData('order_stored_data');
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();

  }
}
