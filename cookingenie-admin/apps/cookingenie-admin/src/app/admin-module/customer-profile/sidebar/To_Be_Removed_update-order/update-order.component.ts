import { Component, OnInit, ChangeDetectorRef, AfterViewInit, ViewChild, Output, EventEmitter, Input} from '@angular/core';
import * as moment from 'moment';
import { FormGroup } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { SlickCarouselComponent } from 'ngx-slick-carousel';
import { Guid } from 'guid-typescript';
import { Subject, takeUntil } from 'rxjs';
import {
  ManageOrderService, EncryptKey,
  DecryptKey, OrderService
} from '@cookingenie/utility';
@Component({
  selector: 'app-update-order',
  templateUrl: './update-order.component.html',
  styleUrls: ['./update-order.component.scss'],
})
export class UpdateOrderComponent implements OnInit, AfterViewInit {
  @ViewChild('slickModalDateSlotSlider') slickModalDateSlotSlider!: SlickCarouselComponent;
  @Output() emitCloseEvent = new EventEmitter();
  @Input() orderData: any;
  public orderId = Guid.EMPTY;
  private obj = { apiCalled: false, isClose: true };
  public dateCollection = [];
  public dateSlotIndex = 0;
  public selectedTimeSlotId = null;
  public selectedSlotDetails: any;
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
  public selectedHour = null;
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

  constructor(
    private cdr: ChangeDetectorRef,
    private alertService: ToastrService,
    private orderService: OrderService,
    private checkProcessService: ManageOrderService
  ) {
    this.MinhandleChange('00');
  }
  ngOnInit(): void {
    if (this.orderData.chefId != Guid.EMPTY) {
      this.getAvailabilityDates();
    }
    this.orderId = this.orderData.orderId;
  }
  ngAfterViewInit(): void { }

  closeComponent(): void {
    this.emitCloseEvent.emit(this.obj);
  }

  getAvailabilityDates(): void {
    let portionDuration = this.getPortionDuration();
    var selectedDate = {
      Duration: 90,
    };
    var cookingSlotModel = {
      GenieId: this.orderData.chefId,
      TotalRecord: null,
      OrderId: this.orderData.orderId,
      ServiceStyleId: this.orderData.serviceStyleId,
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
              (i) =>
                moment(i.date).format('MM/DD/YYYY') ===
                moment(this.orderData.scheduleDate).format('MM/DD/YYYY')
            );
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
    let portionDuration = [];
    const dish =
      this.orderData.itemList.length > 0
        ? this.orderData.itemList.reduce((prev, current) =>
          prev && prev.portion > current.portion ? prev : current
        )
        : 0;
    const combo =
      this.orderData.comboItemList.length > 0
        ? this.orderData.comboItemList.reduce((prev, current) =>
          prev && prev.portion > current.portion ? prev : current
        )
        : 0;
    const mealprep =
      this.orderData.mealPrepItemList.length > 0
        ? this.orderData.mealPrepItemList.reduce((prev, current) =>
          prev && prev.portionSize > current.portionSize ? prev : current
        )
        : 0;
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

  getTimeSlot(scheduleDate) {
    let portionDuration = this.getPortionDuration();
    var model = {
      ScheduleDate: scheduleDate,
      GenieId: this.orderData.chefId,
      orderId: this.orderData.orderId,
      ServiceStyleId: this.orderData.serviceStyleId,
      PortionDuration: portionDuration,
    };
    this.selectedDate = scheduleDate;

    this.checkProcessService.getScheduleTimeSlot(model).subscribe((result) => {
      if (result) {
        this.scheduleTimeSlot = result?.data;
        if (
          this.orderData.scheduleDateSMSFormat ==
          moment(scheduleDate).format('MM/DD/YYYY')
        ) {
          this.selectedTimeSlot = this.orderData.toTime
            ? this.orderData.toTime
            : 'Select Time Slot';
          this.timeModel.hour = this.orderData.selectedHour;
          this.timeModel.minute = this.orderData.selectedMin.toString();
          this.selectedHour = this.orderData.selectedHour;
          this.selectedMin = this.orderData.selectedMin;
        } else {
          this.timeModel.hour = '';
          this.timeModel.minute = '';
          this.selectedTimeSlot = 'Select Time Slot';
        }
      }
    });
  }

  handleDateChange(item: any, index: number): void {
    this.dateSlotIndex = index;
    this.timeModel.hour = '';
    this.timeModel.minute = '00';
    this.selectedHour = null;
    this.selectedMin = '00';
    this.getTimeSlot(item.date);
  }
  HourhandleChange(value) {
    this.selectedHour = null;
    if (value) {
      this.selectedHour = value;
      this.timeModel.hour = value;
      this.handleTimeChange(false);
    } else {
      this.selectedHour = null;
    }
  }

  MinhandleChange(value) {
    this.selectedMin = '';
    this.selectedMin = value;
    this.timeModel.minute = value;
    if (this.selectedHour) {
      this.handleTimeChange(false);
    }
  }
  handleTimeChange(isSave) {
    this.disableRescheduleButton = true;
    if (this.timeModel.hour == null || this.timeModel.hour == '') {
      this.alertService.error('Please select cooking date and slot');
      this.disableRescheduleButton = false;
      return;
    }
    let selectedTime;
    if (this.selectedMin == '30') {
      let time = moment(this.selectedHour, 'h:mmA')
        .add(Number(this.selectedMin), 'minutes')
        .format('h:mmA');
      selectedTime = time;
    } else {
      selectedTime = moment(this.selectedHour, 'h:mmA').format('h:mmA');
    }
    let portionDuration = this.getPortionDuration();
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

  submit() {
    this.disableRescheduleButton = true;
    if (this.timeModel.hour == null || this.timeModel.hour == '') {
      this.alertService.error('Please select cooking date and slot');
      this.disableRescheduleButton = false;
      return;
    } else {
      let portionDuration = this.getPortionDuration();
      var validateModel = {
        ScheduleDate: this.rescheduleModel.AvaliablityDate,
        FromTime: this.rescheduleModel.FromTime,
        ToTime: this.rescheduleModel.ToTime,
        OrderId: this.rescheduleModel.OrderId,
        GenieId: this.orderData.chefId,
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

  // ON DESTROY UNSUBSCRIBE THE SUBSCRIPTION
  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }
}
