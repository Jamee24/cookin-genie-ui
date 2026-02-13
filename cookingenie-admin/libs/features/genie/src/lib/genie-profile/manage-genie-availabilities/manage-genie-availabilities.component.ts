import {
  Component,
  Inject,
  Input,
  OnDestroy,
  OnInit,
  ViewChild,
} from '@angular/core';
import { GenieAvailabilityService } from '@cookingenie/utility';
import { takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';
import { DOCUMENT } from '@angular/common';
import {
  OverrideAvailability,
  SingleWeekdayAvailability,
} from '@cookingenie/utility';
import { ToastrService } from 'ngx-toastr';
import { ManageWeeklyAvailabilityComponent, AVAILABILITY_UPDATE_TYPE, AvailabilityChange, ICalendarOrders, TimeSlot } from '@cookingenie/availability';

@Component({
  selector: 'app-manage-genie-availabilities',
  templateUrl: './manage-genie-availabilities.component.html',
  styleUrls: ['./manage-genie-availabilities.component.scss'],
})
export class ManageGenieAvailabilitiesComponent implements OnInit, OnDestroy {
  @ViewChild('appManageWeeklyAvailability') appManageWeeklyAvailability!: ManageWeeklyAvailabilityComponent;
  @Input() genieId = '';
  @Input() availabilityView = 1;
  @Input() isNav = true;
  // FULL CALENDAR
  public monthStartIndex = 0;
  public minimumSlotGap = 120;
  public monthlyAvailabilities: any = [];
  // OVER RIDE CALENDAR OVERLAY
  public overrideType: string | number = AVAILABILITY_UPDATE_TYPE.OVERRIDE_DATE;
  public overrideCalendarOverlay = false;
  public overlayTitle = '';
  public isDisabledAdd = false;
  public isOverrideDate = false;
  public selectedOverrideDate = '';
  public allSelectedDates = [];
  public allSlotsInterval = [];
  public slotsCollection: TimeSlot[] = [];
  public weekDay = 0;
  public weekDayName = '';
  public orderData: ICalendarOrders[] = [];
  private ngUnsubscribe$ = new Subject<boolean>();

  constructor(
    private genieAvailabilityService: GenieAvailabilityService,
    private alertService: ToastrService,
    @Inject(DOCUMENT) private document: Document
  ) {
    this.monthStartIndex = new Date().getMonth();
  }

  ngOnInit() {
    this.getAllData();
  }

  getAllData(): void {
    this.getMonthlyAvailabilities();
    this.getMonthlyOrders();
  }

  onChangeAvailabilityView(num: number): void {
    this.slotsCollection = [];
    this.monthStartIndex = new Date().getMonth();
    if (this.availabilityView !== 1 && num === 1) {
      this.getAllData();
    }
    this.availabilityView = num;
  }

  getMonthlyAvailabilities(): void {
    const currentYear = new Date().getFullYear();
    const day: Date = new Date(currentYear,this.monthStartIndex,1);
    // const day: Date = new Date(new Date().setMonth(this.monthStartIndex));
    const startDateOfCalendar = this.getStartDateForCalendar(day);
    const yearNumber = startDateOfCalendar.toLocaleString('default', {
      year: 'numeric',
    });
    const monthNumber = startDateOfCalendar.toLocaleString('default', {
      month: '2-digit',
    });
    const dayNumber = startDateOfCalendar.toLocaleString('default', {
      day: '2-digit',
    });
    const startDate = yearNumber + '-' + monthNumber + '-' + dayNumber;
    const payload = {
      genieId: this.genieId,
      startDate: startDate,
      duration: 42,
    };
    this.genieAvailabilityService
      .getMonthlyAvailabilities(payload)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe({
        next: (res) => {
          if (res) {
            this.monthlyAvailabilities = res.data;
          }
        },
        error: (error) => {},
      });
  }

  getMonthlyOrders(): void {
    const currentYear = new Date().getFullYear();
    const day: Date = new Date(currentYear,this.monthStartIndex,1);
    // const day: Date = new Date(new Date().setMonth(this.monthStartIndex));
    const startDateOfCalendar = this.getStartDateForCalendar(day);
    const yearNumber = startDateOfCalendar.toLocaleString('default', {
      year: 'numeric',
    });
    const monthNumber = startDateOfCalendar.toLocaleString('default', {
      month: '2-digit',
    });
    const dayNumber = startDateOfCalendar.toLocaleString('default', {
      day: '2-digit',
    });
    const startDate = yearNumber + '-' + monthNumber + '-' + dayNumber;
    const payload = {
      genieId: this.genieId,
      startDate: startDate,
      duration: 42,
    };
    this.orderData = [];
    this.genieAvailabilityService
      .getMonthlyOrders(payload)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe({
        next: (res) => {
          if (res && res.data) {
            this.orderData = res.data;
          }
        },
        error: (error) => {},
      });
  }

  private getStartDateForCalendar(selectedDate: Date): Date {
    let lastDayOfPreviousMonth = new Date(selectedDate.setDate(0));
    let startDateOfCalendar = lastDayOfPreviousMonth;
    if (startDateOfCalendar.getDay() !== 0) {
      do {
        startDateOfCalendar = new Date(
          startDateOfCalendar.setDate(startDateOfCalendar.getDate() - 1)
        );
      } while (startDateOfCalendar.getDay() !== 0);
    }
    return startDateOfCalendar;
  }

  onMonthChange(num: number): void {
    this.monthStartIndex = num;
    this.monthlyAvailabilities = [];
    this.getAllData();
  }

  onCalendarActionChange(event: AvailabilityChange): void {
    if (event) {
      this.overrideType = event.type;
      if (
        event.type === AVAILABILITY_UPDATE_TYPE.OVERRIDE_DATE ||
        event.type === AVAILABILITY_UPDATE_TYPE.OVERRIDE_ALL_WEEK
      ) {
        this.overrideCalendarOverlay = true;
        this.document.body.classList.add('overflow-hidden');
      }
      if (event.type === AVAILABILITY_UPDATE_TYPE.OVERRIDE_DATE) {
        this.overlayTitle =
          'Select the date(s) you want to assign specific hours';
        this.isOverrideDate = true;
        if (event.date) {
          this.selectedOverrideDate = this.covertDateToYYYMMDD(event.date);
        }
        this.slotsCollection = [...event.interval];
      } else if (event.type === AVAILABILITY_UPDATE_TYPE.OVERRIDE_ALL_WEEK) {
        this.weekDayName = event.weekDayName;
        this.overlayTitle = `Update ${this.weekDayName} availability`;
        this.isOverrideDate = false;
        this.slotsCollection = [...event.interval];
        this.weekDay = event.weekDay;
      } else if (event.type === AVAILABILITY_UPDATE_TYPE.RESET) {
        const payloadDate = this.covertDateToYYYMMDD(event.date);
        this.onDeleteOverride(payloadDate);
      } else if (event.type === AVAILABILITY_UPDATE_TYPE.UNAVAILABLE_DATE) {
        const payloadDate = this.covertDateToYYYMMDD(event.date);
        this.onMarkUnavailable(payloadDate);
      }
    }
  }

  covertDateToYYYMMDD(date: Date): string {
    const yearNumber = date.toLocaleString('default', { year: 'numeric' });
    const monthNumber = date.toLocaleString('default', { month: '2-digit' });
    const dayNumber = date.toLocaleString('default', { day: '2-digit' });
    return yearNumber + '-' + monthNumber + '-' + dayNumber;
  }

  onCheckSlotErrorHandler(event: boolean): void {
    this.isDisabledAdd = event;
  }

  closeOverlay(): void {
    this.overrideCalendarOverlay = false;
    this.isOverrideDate = false;
    this.slotsCollection = [];
    this.allSlotsInterval = [];
    this.allSelectedDates = [];
    this.selectedOverrideDate = '';
    this.isDisabledAdd = false;
    this.document.body.classList.remove('overflow-hidden');
  }

  getAllSelectedDates(event: any): void {
    this.allSelectedDates = [...event];
  }

  onHandleSlotChange(event: any): void {
    this.allSlotsInterval = [...event];
  }

  saveAvailabilities(): void {
    this.isDisabledAdd = true;
    if (this.overrideType === AVAILABILITY_UPDATE_TYPE.OVERRIDE_DATE) {
      this.onOverrideDates();
    } else if (
      this.overrideType === AVAILABILITY_UPDATE_TYPE.OVERRIDE_ALL_WEEK
    ) {
      this.onUpdateSingleWeekDay();
    }
  }

  onOverrideDates(): void {
    const payload: OverrideAvailability = {
      genieId: this.genieId,
      overrideDates: [],
    };
    if (this.allSelectedDates && this.allSelectedDates.length === 0) {
      this.alertService.warning('Please select atleast 1 date to edit avaialability');
      this.isDisabledAdd = false;
      return;
    }
    this.allSelectedDates.forEach((x) => {
      const newObj = {
        availabilityDate: x,
        weekDay: new Date(x).getDay(),
        isUnavailable: this.allSlotsInterval && this.allSlotsInterval.length > 0 ? false : true,
        interval: this.allSlotsInterval,
      };
      payload.overrideDates.push(newObj);
    });

    this.genieAvailabilityService
      .overrideAvailabilities(payload)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe({
        next: (res) => {
          if (res.data) {
            this.closeOverlay();
            this.alertService.success(
              'You have override availabilty for this date only.'
            );
            switch (this.availabilityView) {
              case 2: {
                if (this.appManageWeeklyAvailability)
                  this.appManageWeeklyAvailability.getWeeklyAvailability();
                break;
              }
              default: {
                this.getAllData();
                break;
              }
            }
          } else {
            this.alertService.error(res.message);
            this.isDisabledAdd = false;
          }
        },
        error: (error) => {},
      });
  }

  onUpdateSingleWeekDay(): void {
    const payload: SingleWeekdayAvailability = {
      genieId: this.genieId,
      weekday: this.weekDay,
      interval: this.allSlotsInterval,
    };
    this.genieAvailabilityService
      .updateSingleWeekdayAvailability(payload)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe({
        next: (res) => {
          if (res && res.data) {
            this.closeOverlay();
            this.alertService.success(
              `You have updated ${this.weekDayName.toLowerCase()} availabilty successfully.`
            );
            this.getAllData();
          }
        },
        error: (error) => {},
      });
  }

  onDeleteOverride(date: string): void {
    const payload = {
      overrideDate: date,
    };
    this.genieAvailabilityService
      .deleteOverrideAvailability(payload, this.genieId)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe({
        next: (res) => {
          if (res && res.data) {
            this.closeOverlay();
            this.alertService.success(`Availabilty updated successfully.`);
            this.getAllData();
          } else {
            this.alertService.warning(res.message.message);
            this.isDisabledAdd = false;
          }
        },
        error: (error) => {},
      });
  }

  onMarkUnavailable(date: string): void {
    const payload: OverrideAvailability = {
      genieId: this.genieId,
      overrideDates: [
        {
          availabilityDate: date,
          weekDay: new Date(date).getDay(),
          isUnavailable: true,
          interval: [],
        },
      ],
    };
    this.genieAvailabilityService
      .overrideAvailabilities(payload)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe({
        next: (res) => {
          if (res.data) {
            this.closeOverlay();
            this.alertService.success(
              'You have override availabilty for this date only.'
            );
            this.getAllData();
          } else {
            this.alertService.error(res.message);
            this.isDisabledAdd = false;
          }
        },
        error: (error) => {},
      });
  }

  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }
}
