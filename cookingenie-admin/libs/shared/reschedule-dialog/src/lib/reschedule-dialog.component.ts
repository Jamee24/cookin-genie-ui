import { BsDropdownModule } from 'ngx-bootstrap/dropdown';
import { CommonModule } from '@angular/common';
import { Component, OnInit, ChangeDetectorRef, ViewChild, Output, EventEmitter, Input, OnDestroy } from '@angular/core';
import * as moment from 'moment';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { SlickCarouselComponent, SlickCarouselModule } from 'ngx-slick-carousel';
import { Guid } from 'guid-typescript';
import { Subject, takeUntil } from 'rxjs';
import { ManageOrderService, EncryptKey, DecryptKey, OrderService, IOrders, DEFAULT_DATE_MONTH_DAY_YEAR, DEFAULT_DATE_MONTH_DAYOFMONTH_YEAR } from '@cookingenie/utility';
import { format } from 'date-fns';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-reschedule-dialog',
  standalone: true,
  imports: [CommonModule, SlickCarouselModule, BsDropdownModule],
  templateUrl: './reschedule-dialog.component.html',
  styleUrl: './reschedule-dialog.component.scss',
})
export class RescheduleDialogComponent implements OnInit, OnDestroy {
  @ViewChild('slickModalDateSlotSlider')
  slickModalDateSlotSlider!: SlickCarouselComponent;
  @Output() emitCloseEvent = new EventEmitter();
  @Input() orderData = {} as IOrders;
  public orderId = Guid.EMPTY;
  private obj = { apiCalled: false, isClose: true };
  public dateCollection: any = [];
  public dateSlotIndex = 0;
  public orderDetail = null;
  public selectedTimeSlotId = null;
  public selectedSlotDetails: any;
  public orderDateSlotIndex = 0;
  public disableRescheduleButton = false;
  public sliderDateSlotConfig = {
    slidesToShow: 5,
    slidesToScroll: 3,
    dots: false,
    arrows: true,
    infinite: false,
    prevArrow: '<a class="slickNavPrev"><em class="icon-arrow-prev"></em></a>',
    nextArrow: '<a class="slickNavNext"><em class="icon-arrow-next"></em></a>',
    responsive: [
      {
        breakpoint: 1000,
        settings: {
          mobileFirst: true,
          slidesToShow: 3,
          slidesToScroll: 2,
        },
      },
      {
        breakpoint: 450,
        settings: {
          mobileFirst: true,
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
    ],
  };
  private ngUnsubscribe$ = new Subject();

  currentDate = moment().format('MM/DD/YYYY');
  aIndex = 0;
  ShowCookingDetail = false;
  clicked = false;
  continueTextButton = 'Reschedule';
  encryptKey = EncryptKey;
  genieVisitDate: any;
  decryptKey = DecryptKey;
  avaliablities = null;
  slideConfig = null;
  minDate!: Date;
  dynamicCookingdateForm!: FormGroup;
  submitted = false;
  genieId: any = 0;
  timeSlotList = [];
  basketView: any;
  basketId: any;
  reOrder = false;
  invalidZipCode = false;
  slotCount: any;
  fromTime: any;
  toTime: any;
  selectedDate: any;
  resPons = false;
  totalAmount: any = 0;
  visitDate = { ToTime: '', FromTime: '', VisitDate: '' };
  filter: any;

  public scheduleTimeSlot = [];
  public scheduleTimeSlotMin = [
    { id: '00', value: '00', label: '00' },
    { id: '30', value: '30', label: '30' },
  ];
  public selectedHour: any = 0;
  public selectedMin: any;
  public timeModel = {
    hour: '',
    minute: '00',
  };
  public selectedTimeSlot = 'Select Time Slot';
  public rescheduleModel = {
    OrderId: Guid.EMPTY,
    AvaliablityDate: '',
    AvaliablityId: '',
    FromTime: '',
    ToTime: '',
    PortionSize: 0,
    PortionDuration: null,
  };
  public orderItemData: any = null;

  constructor(
    private cdr: ChangeDetectorRef,
    private alertService: ToastrService,
    private orderService: OrderService,
    private checkProcessService: ManageOrderService,
    private spinner: NgxSpinnerService
  ) {
    this.MinhandleChange('00');
  }
  ngOnInit(): void {
    this.orderId = this.orderData.orderInfo.orderId;
    this.getOrderDetail();
  }

  getOrderDetail(): void {
    this.orderService
      .getOrderDetailByOrderId(this.orderId)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        this.orderItemData = res.data;
        if (this.orderData.orderGenieInfo.genieId != Guid.EMPTY) {
          this.getAvailabilityDates();
        }
      });

    this.checkProcessService
      .GetOrderDetail(this.orderId)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        if (res) {
          this.orderDetail = res?.data;
        }
      });
  }

  closeComponent(): void {
    this.emitCloseEvent.emit(this.obj);
  }

  getAvailabilityDates(): void {
    const portionDuration = this.getPortionDuration();
    const selectedDate = {
      Duration: 180,
    };
    const cookingSlotModel = {
      GenieId: this.orderData.orderGenieInfo.genieId,
      TotalRecord: null,
      OrderId: this.orderData.orderInfo.orderId,
      ServiceStyleId: this.orderItemData.serviceStyleId,
      serviceStylePortion: this.orderItemData.serviceStylePortion,
      SelectedDate: selectedDate,
      PortionDuration: portionDuration,
    };
    this.checkProcessService
      .cookingDateNew(cookingSlotModel)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        if (res) {
          setTimeout(() => {
            this.dateCollection = res?.data;
            this.dateSlotIndex = this.dateCollection.findIndex(
              (i: any) =>
                moment(i.date).format('MM/DD/YYYY') ===
                moment(this.orderData.orderInfo.scheduleDate).format('MM/DD/YYYY')
            );
            this.orderDateSlotIndex=this.dateSlotIndex;
            if (this.dateSlotIndex <= 0) {
              this.dateSlotIndex = 0;
              this.getTimeSlot(this.dateCollection[0].date);
            }

            setTimeout(() => {
              if (this.dateSlotIndex > 0) {
                if (this.slickModalDateSlotSlider) {
                  this.getTimeSlot(
                    this.dateCollection[this.dateSlotIndex].date
                  );
                  this.slickModalDateSlotSlider.slickGoTo(this.dateSlotIndex);
                  this.cdr.detectChanges();
                }
              }
            }, 1000);
          }, 500);
        }
      });
  }

  getPortionDuration(): any {
    const portionDuration = [];
    // const model = {
    //   itemType: 1,
    //   portionSize: 2,
    // }
    // const dish = this.orderData.itemList.length > 0 ? this.orderData.itemList.reduce((prev:any, current:any) => prev && prev.portion > current.portion ? prev : current) : 0;
    // const combo = this.orderData.comboItemList.length > 0 ? this.orderData.comboItemList.reduce((prev:any, current:any) => prev && prev.portion > current.portion ? prev : current) : 0;
    // const mealprep = this.orderData.mealPrepItemList.length > 0 ? this.orderData.mealPrepItemList.reduce((prev:any, current:any) => prev && prev.portionSize > current.portionSize ? prev : current ): 0;

    const dish = this.orderItemData.itemList.length > 0 ? this.orderItemData.itemList.reduce((prev:any, current:any) => prev && prev.portion > current.portion ? prev : current) : 0;
    const combo = this.orderItemData.comboItemList.length > 0 ? this.orderItemData.comboItemList.reduce((prev:any, current:any) => prev && prev.portionSize > current.portionSize ? prev : current) : 0;
    const mealprep = this.orderItemData.mealPrepItemList.length > 0 ? this.orderItemData.mealPrepItemList.reduce((prev:any, current:any) => prev && prev.portionSize > current.portionSize ? prev : current ): 0;
    if (dish != 0) {
      // model.itemType = 1;
      // model.portionSize = dish.portionSize;
      const model = {
        itemType: 1,
        portionSize: dish.portion,
      };
      portionDuration.push(model);
    }
    if (combo != 0) {
      // model.itemType = 3;
      // model.portionSize = combo.portionSize;
      const model = {
        itemType: 3,
        portionSize: combo.portionSize,
      };
      portionDuration.push(model);
    }
    if (mealprep != 0) {
      // model.itemType = 4;
      // model.portionSize = mealprep.portionSize;
      const model = {
        itemType: 4,
        portionSize: mealprep.portionSize,
      };
      portionDuration.push(model);
    }
    return portionDuration;
  }

  getTimeSlot(scheduleDate: any) {
    const portionDuration = this.getPortionDuration();
    const model = {
      ScheduleDate: scheduleDate,
      GenieId: this.orderData.orderGenieInfo.genieId,
      orderId: this.orderData.orderInfo.orderId,
      ServiceStyleId: this.orderItemData.serviceStyleId,
      serviceStylePortion: this.orderItemData.serviceStylePortion,
      PortionDuration: portionDuration,
    };
    this.selectedDate = scheduleDate;

    this.checkProcessService.getScheduleTimeSlot(model).subscribe((result) => {
      if (result) {
        this.scheduleTimeSlot = result?.data;
        if (this.convertDateFormat(this.orderData.orderInfo.scheduleDate) == moment(scheduleDate).format('MM/DD/YYYY')) {
          this.selectedTimeSlot = this.orderData.orderInfo.toTime ? this.orderData.orderInfo.toTime : 'Select Time Slot';
          this.timeModel.hour = this.orderData.orderInfo.selectedHour;
          this.timeModel.minute = this.orderData.orderInfo.selectedMin.toString();
          this.selectedHour = this.orderData.orderInfo.selectedHour;
          this.selectedMin = this.orderData.orderInfo.selectedMin;
        } else {
          this.timeModel.hour = '';
          this.timeModel.minute = '';
          this.selectedTimeSlot = 'Select Time Slot';
        }
      }
    });
  }

  handleDateChange(item: any, index: number): void {
    if (this.orderDetail?.tipForGenie) {
      this.spinner.show();
      this.checkCardExpiryForTip(item, index);
    } else {
      this.setSelectedDate(item, index);
    }
  }
  setSelectedDate(item: any, index: number) {
    this.dateSlotIndex = index;
    this.timeModel.hour = '';
    this.timeModel.minute = '00';
    this.selectedHour = 0;
    this.selectedMin = '00';
    this.getTimeSlot(item.date);
  }
  HourhandleChange(value: any) {
    this.selectedHour = 0;
    if (value) {
      this.selectedHour = value;
      this.timeModel.hour = value;
      this.handleTimeChange(false);
    } else {
      this.selectedHour = 0;
    }
  }

  MinhandleChange(value: any) {
    this.selectedMin = '';
    this.selectedMin = value;
    this.timeModel.minute = value;
    if (this.selectedHour) {
      this.handleTimeChange(false);
    }
  }
  handleTimeChange(isSave: any) {
    this.disableRescheduleButton = true;
    if (this.timeModel.hour == null || this.timeModel.hour == '') {
      this.alertService.error('Please select cooking date and slot');
      this.disableRescheduleButton = false;
      return;
    }
    let selectedTime;
    if (this.selectedMin == '30') {
      const time = moment(this.selectedHour, 'h:mmA')
        .add(Number(this.selectedMin), 'minutes')
        .format('h:mmA');
      selectedTime = time;
    } else {
      selectedTime = moment(this.selectedHour, 'h:mmA').format('h:mmA');
    }
    const portionDuration = this.getPortionDuration();
    this.checkProcessService
      .getAdminPortionDuration(portionDuration)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result: any) => {
        this.selectedTimeSlot = this.selectedHour;
        this.rescheduleModel.AvaliablityId = Guid.create().toString();
        this.rescheduleModel.FromTime = moment(selectedTime, 'h:mmA')
          .add(-result?.data, 'minutes')
          .format('h:mmA');
        this.rescheduleModel.ToTime = selectedTime;
        this.rescheduleModel.OrderId = this.orderId;
        this.rescheduleModel.AvaliablityDate = moment(this.selectedDate).format(
          'YYYY-MM-DD'
        );
        if (isSave) this.submit();
        else this.disableRescheduleButton = false;
      });
  }

  checkCardExpiryForTip(event: any, index: number) {
    const model = {
      expMonth: this.orderDetail?.cardExpiryMonth,
      expYear: this.orderDetail?.cardExpiryYear,
      orderDate: event.calenderDate,
      orderStatus: this.orderDetail?.orderStatusId,
    };
    this.checkProcessService.getIsCardExpired(model)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe({
        next: (res) => {
          if (!res?.data) {
            this.spinner.hide();
            this.setSelectedDate(event, index);
          }
        },error: (err) => {
          this.spinner.hide();
          this.dateSlotIndex = this.orderDateSlotIndex;
          this.alertService.error( `Order rescheduling for ${format(new Date(event.calenderDate), DEFAULT_DATE_MONTH_DAYOFMONTH_YEAR)} is not allowed as your card will expire by the time of tip processing.`);
          this.getTimeSlot(
            this.dateCollection[this.dateSlotIndex].date
          );
        },
      });
  }

  submit() {
    this.disableRescheduleButton = true;
    if (this.timeModel.hour == null || this.timeModel.hour == '') {
      this.alertService.error('Please select cooking date and slot');
      this.disableRescheduleButton = false;
      return;
    } else {
      const portionDuration = this.getPortionDuration();
      const validateModel = {
        ScheduleDate: this.rescheduleModel.AvaliablityDate,
        FromTime: this.rescheduleModel.FromTime,
        ToTime: this.rescheduleModel.ToTime,
        OrderId: this.rescheduleModel.OrderId,
        GenieId: this.orderData.orderGenieInfo.genieId,
        PortionDuration: portionDuration,
      };
      this.rescheduleModel.PortionDuration = portionDuration;
      this.checkProcessService
        .validateTimeSlot(validateModel)
        .subscribe((result) => {
          if (!result.isScheduleConflict) {
            this.orderService
              .rescheduleOrder(this.rescheduleModel)
              .subscribe((result) => {
                if (result?.data) {
                  this.alertService.success(
                    'You have selected ' +
                      this.rescheduleModel.FromTime +
                      ' - ' +
                      this.rescheduleModel.ToTime +
                      ' slot on ' +
                      moment(this.selectedDate.date).format('MM-DD-YYYY')
                  );
                  this.obj.apiCalled = true;
                  this.emitCloseEvent.emit(this.obj);
                  this.disableRescheduleButton = false;
                }
              });
          } else {
            this.disableRescheduleButton = false;
            this.alertService.error('Selected timeslot is booked or freezed');
          }
        });
    }
  }

  convertDateFormat(val: any): string {
    return format(val, DEFAULT_DATE_MONTH_DAY_YEAR);
  }

  // ON DESTROY UNSUBSCRIBE THE SUBSCRIPTION
  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }
}

