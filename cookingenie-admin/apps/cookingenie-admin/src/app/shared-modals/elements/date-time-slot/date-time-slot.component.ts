import { ToastrService } from 'ngx-toastr';
import {
  Component,
  Input,
  OnInit,
  ViewChild,
  OnDestroy,
  Output,
  EventEmitter,
  ChangeDetectorRef,
  OnChanges,
  SimpleChanges,
} from '@angular/core';
import * as _ from 'lodash-es';
import * as moment from 'moment';
import { takeUntil } from 'rxjs/internal/operators/takeUntil';
import { Subject } from 'rxjs/internal/Subject';
import { SlickCarouselComponent } from 'ngx-slick-carousel';
import { Guid } from 'guid-typescript';
import { ManageOrderService, scheduleTimeSlot, IUserDateTime } from '@cookingenie/utility';

@Component({
  selector: 'app-date-time-slot',
  templateUrl: './date-time-slot.component.html',
  styleUrls: ['./date-time-slot.component.scss'],
})
export class DateTimeSlotComponent implements OnInit, OnChanges, OnDestroy {
  @ViewChild('slickModalDateSlotSlider')
  slickModalDateSlotSlider: SlickCarouselComponent;
  @Input() genieId: string;
  @Input() data: any;
  @Output() emitChanges = new EventEmitter();
  private obj = { isClosed: true, isApiCalled: false, model: null };
  public isDateTimeSlotUpdate = false;
  public hasWeekActive = 1;
  public dateCollection = [];
  public groupByWeekCollection = {
    currentWeek: [],
    nextWeek: [],
    otherWeek: [],
  };
  public dateSlotIndex = 0;
  public slickDateConfig = {
    slidesToShow: 7,
    slidesToScroll: 7,
    dots: false,
    arrows: true,
    infinite: false,
    mobileFirst: true,
    prevArrow: '<a class="slickNavPrev"><em class="icon-arrow-prev"></em></a>',
    nextArrow: '<a class="slickNavNext"><em class="icon-arrow-next"></em></a>',
  };
  public model = {} as IUserDateTime;
  public isDisabled = false;
  public isMobileView = false;
  public animType = 'fade';
  public sliceEndLimit = 20;
  public selectedDate = '';
  public selectedTimeSlotId = '';
  public hideLoader = false;
  private ngUnsubscribe$ = new Subject();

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
  constructor(
    private checkProcessService: ManageOrderService,
    private cdr: ChangeDetectorRef,
    private alertService: ToastrService
  ) {}

  ngOnInit(): void {
    this.MinhandleChange('00');
    this.isMobileView = false;
    if (this.isMobileView) {
      this.animType = 'slideUp';
      this.sliceEndLimit = 4;
    }
    this.model = {
      date: '',
      id: Guid.EMPTY,
      fromTime: '',
      toTime: '',
    };
  }

  ngOnChanges(changes: SimpleChanges): void {
    // if (changes) {
    //   this.selectedDate = this.data ? moment(this.data.scheduleDate).format('MM/DD/YYYY') : '';
    //   this.selectedTimeSlotId = this.data ? this.data.avaliablityId : '';
    // }
  }

  selectAvailabilityWeek(type: number, isUnSlick: boolean): void {
    this.dateSlotIndex = 0;
    this.dateCollection = [];

    if (type === 1) {
      this.hasWeekActive = 1;
      this.dateCollection = [...this.groupByWeekCollection.currentWeek];
      this.dateSlotIndex = this.dateCollection.findIndex(
        (i) =>
          moment(i.date).format('MM/DD/YYYY') ===
          moment(this.selectedDate).format('MM/DD/YYYY')
      );
      if (this.dateSlotIndex == -1) {
        this.dateSlotIndex =
          this.groupByWeekCollection.currentWeek.length > 0
            ? 0
            : this.dateSlotIndex;
      }
    } else if (type === 2) {
      this.hasWeekActive = 2;
      this.dateCollection = [...this.groupByWeekCollection.nextWeek];
      this.dateSlotIndex = this.dateCollection.findIndex(
        (i) =>
          moment(i.date).format('MM/DD/YYYY') ===
          moment(this.selectedDate).format('MM/DD/YYYY')
      );
      if (this.dateSlotIndex == -1) {
        this.dateSlotIndex =
          this.groupByWeekCollection.nextWeek.length > 0
            ? 0
            : this.dateSlotIndex;
      }
    } else {
      this.hasWeekActive = 3;
      this.dateCollection = [...this.groupByWeekCollection.otherWeek];
      this.dateSlotIndex = this.dateCollection.findIndex(
        (i) =>
          moment(i.date).format('MM/DD/YYYY') ===
          moment(this.selectedDate).format('MM/DD/YYYY')
      );
      if (this.dateSlotIndex == -1) {
        this.dateSlotIndex =
          this.groupByWeekCollection.otherWeek.length > 0
            ? 0
            : this.dateSlotIndex;
      }
      setTimeout(() => {
        if (this.dateSlotIndex > 0) {
          this.slickModalDateSlotSlider.slickGoTo(this.dateSlotIndex);
          this.cdr.detectChanges();
        }
      }, 700);
    }
  }

  getSlots(): void {
    var selectedDate = {
      Duration: 90,
    };
    var cookingSlotModel = {
      GenieId: this.genieId,
      TotalRecord: null,
      OrderId: this.data.orderId,
      SelectedDate: selectedDate,
    };
    this.checkProcessService
      .cookingDateNew(cookingSlotModel)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        if (res) {
          this.dateCollection = res?.data;
          this.hideLoader = true;

          this.dateSlotIndex = this.dateCollection.findIndex(
            (i) =>
              moment(i.date).format('MM/DD/YYYY') ===
              moment(this.selectedDate).format('MM/DD/YYYY')
          );
          setTimeout(() => {
            if (this.dateSlotIndex > 0) {
              this.getTimeSlot(this.dateCollection[this.dateSlotIndex].date);
              this.slickModalDateSlotSlider.slickGoTo(this.dateSlotIndex);
            } else {
              this.dateSlotIndex = 0;
              this.getTimeSlot(this.dateCollection[0].date);
            }
          }, 700);
        }
      });
  }
  getTimeSlot(scheduleDate) {
    var model = {
      ScheduleDate: scheduleDate,
      GenieId: this.genieId,
      orderId: this.data.orderId,
    };
    this.selectedDate = scheduleDate;
    this.checkProcessService.getScheduleTimeSlot(model).subscribe((result) => {
      if (result) {
        this.selectedTimeSlot = this.data.fromTime
          ? this.data.fromTime
          : 'Select Time Slot';
        this.scheduleTimeSlot = result?.data;
        if (this.selectedHour) {
          let hours = this.data.selectedHour
            .toString()
            .replace(':30PM', '00PM')
            .replace(':30AM', '00AM');
          let selectedH = this.scheduleTimeSlot.filter((x) => x.value == hours);
          if (selectedH.length > 0) {
            this.timeModel.hour = selectedH[0].id;
          }
        }
        if (this.selectedMin) {
          this.timeModel.minute = this.data.selectedMin;
        }
      }
    });
  }

  handleDateChange(item: any, index: number): void {
    this.model.date = item.date;
    this.model.fromTime = '';
    this.model.toTime = '';
    this.dateSlotIndex = index;
    this.timeModel.hour = '';
    this.timeModel.minute = '00';
    this.selectedHour = null;
    this.selectedMin = '00';
    if (this.data.scheduleDateSMSFormat != item.date) {
      this.data.fromTime = '';
      this.data.toTime = '';
    } else {
      let selectedTime;
      if (this.data.selectedMin == '30') {
        selectedTime = moment(this.data.selectedHour, 'h:mmA')
          .add(Number(this.data.selectedMin), 'minutes')
          .format('h:mmA');
      } else {
        selectedTime = moment(this.data.selectedHour, 'h:mmA').format('h:mmA');
      }
      this.selectedHour = selectedTime;
    }
    this.getTimeSlot(item.date);
    this.cdr.detectChanges();
  }

  HourhandleChange(value) {
    if (value) {
      this.selectedHour = value;
    } else {
      this.selectedHour = null;
    }
  }

  MinhandleChange(value) {
    this.selectedMin = value;
  }
  handleTimeChange(): void {
    if (this.selectedMin == '30') {
      let time = moment(this.selectedHour, 'h:mmA')
        .add(Number(this.selectedMin), 'minutes')
        .format('h:mmA');
      this.selectedHour = time;
    }
    this.model.id = Guid.create().toString();
    this.model.fromTime = this.selectedHour;
    this.model.toTime = moment(this.model.fromTime, 'h:mmA')
      .add(scheduleTimeSlot, 'minutes')
      .format('h:mmA');
    this.cdr.detectChanges();
  }

  cancelChange(): void {}

  toggleChangeSlot(): void {
    this.selectedHour = this.data.selectedHour;
    this.selectedMin = this.data.selectedMin;
    this.isDateTimeSlotUpdate = !this.isDateTimeSlotUpdate;
    if (this.isDateTimeSlotUpdate) {
      this.selectedDate = this.data
        ? moment(this.data.scheduleDate).format('MM/DD/YYYY')
        : '';
      this.selectedTimeSlotId = this.data ? this.data.avaliablityId : '';
      this.model = {
        date: this.selectedDate ? this.selectedDate : '',
        id: this.data.avaliablityId ? this.data.avaliablityId : Guid.EMPTY,
        fromTime: this.data.fromTime ? this.data.fromTime : '',
        toTime: this.data.toTime ? this.data.toTime : '',
      };
      this.getSlots();
    } else {
      this.model = {
        date: '',
        id: Guid.EMPTY,
        fromTime: '',
        toTime: '',
      };
    }
    if (this.isMobileView) {
      if (document.body.classList.contains('overflow-hidden')) {
        document.body.classList.remove('overflow-hidden');
      } else {
        document.body.classList.add('overflow-hidden');
      }
    }
  }

  clearDateSelectionModel(): void {
    this.model = {
      date: this.selectedDate ? this.selectedDate : '',
      id: this.data.avaliablityId ? this.data.avaliablityId : Guid.EMPTY,
      fromTime: this.data.fromTime ? this.data.fromTime : '',
      toTime: this.data.toTime ? this.data.toTime : '',
    };
  }

  updateDateTime(): void {
    this.isDisabled = true;
    if (!this.model.date) {
      this.alertService.error('Please select cooking date & time.');
      this.isDisabled = false;
      return;
    }
    if (this.model.id == Guid.EMPTY) {
      this.alertService.error('Please select cooking date & time.');
      this.isDisabled = false;
      return;
    }
    if (this.selectedHour == null || this.selectedHour == '') {
      this.alertService.error('Please select cooking date & time.');
      this.isDisabled = false;
      return;
    }
    if (this.isDisabled) {
      let selectedHour = null;
      if (this.selectedMin == '30') {
        let time = moment(this.selectedHour, 'h:mmA')
          .add(Number(this.selectedMin), 'minutes')
          .format('h:mmA');
        selectedHour = time;
      } else {
        selectedHour = moment(this.selectedHour, 'h:mmA').format('h:mmA');
      }

      this.data.scheduleDate = moment(this.model.date).format('YYYY-MM-DD');
      this.data.fromTime = selectedHour;
      this.data.toTime = moment(selectedHour, 'h:mmA')
        .add(scheduleTimeSlot, 'minutes')
        .format('h:mmA');
      this.data.avaliablityId = this.model.id;

      this.data.selectedHour = moment(this.selectedHour, 'h:mmA').format('H');
      this.data.selectedMin = this.selectedMin;
      this.data.scheduleDateSMSFormat = moment(this.data.scheduleDate).format(
        'MM/DD/YYYY'
      ); /////
      //Extra code
      this.model.date = this.data.scheduleDate;
      this.model.fromTime = selectedHour;
      this.model.toTime = moment(selectedHour, 'h:mmA')
        .add(scheduleTimeSlot, 'minutes')
        .format('h:mmA');
      this.obj.model = this.model;

      this.emitChanges.emit(this.obj);

      this.isDateTimeSlotUpdate = false;
      this.isDisabled = false;
      this.hasWeekActive = 1;
      this.dateCollection = [];

      if (this.isMobileView) {
        if (document.body.classList.contains('overflow-hidden')) {
          document.body.classList.remove('overflow-hidden');
        }
      }
    }
  }

  loadMoreSlots(): void {
    if (this.sliceEndLimit == 4) {
      this.sliceEndLimit = 20;
    } else {
      this.sliceEndLimit = 4;
    }
  }

  // ON DESTROY UNSUBSCRIBE THE SUBSCRIPTION
  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }
}
