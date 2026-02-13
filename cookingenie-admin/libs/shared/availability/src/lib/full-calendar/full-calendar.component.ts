import {
  Component,
  EventEmitter,
  Inject,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';
import {
  Availabilities,
  AvailabilityChange,
  AvailabiltyDay,
  CalendarDay,
  ICalendarOrders,
} from './calendar.type';
import { CommonModule, DOCUMENT } from '@angular/common';
import { CalendarActionsComponent } from './calendar-actions/calendar-actions.component';
import { TimeFormatPipe } from '@cookingenie/utility';
import { ChunkPipe } from '../pipe/Chunk.pipe';
import { SkeletonLoaderComponent } from '@cookingenie/ui';

@Component({
  selector: 'app-full-calendar',
  standalone: true,
  imports: [CommonModule, CalendarActionsComponent, TimeFormatPipe, ChunkPipe, SkeletonLoaderComponent],
  templateUrl: './full-calendar.component.html',
  styleUrls: ['./full-calendar.component.scss'],
})
export class FullCalendarComponent implements OnInit, OnChanges {
  @Input() weekStartIndex = 0;
  @Input() monthIndex = 0;
  @Input() availabilites: Availabilities[] | null = [];
  @Input() ordersData: ICalendarOrders[] | null = [];
  @Input() minimumSlotGap = 0;
  @Input() isLoaded = false;
  @Output() handleMonthChange = new EventEmitter<number>();
  @Output() emitCalendarOverlayAction = new EventEmitter<AvailabilityChange>();
  public calendarDays: CalendarDay[] = [];
  public monthNames = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];
  public weekdayNames_sort = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  public weekdayNames_full = [
    'Sunday',
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
  ];
  public calendarWeeks: string[] = [];
  public displayMonth = '';
  public displayYear = 0;
  public currentMonth = '';
  public currentYear = 0;
  public isCurrentMonthYear = false;
  public calendarOverlayIndex = '';

  // OVER RIDE CALENDAR OVERLAY
  public overrideCalendarOverlay = false;
  public overlayTitle = '';
  public isDisabledAdd = false;
  public isOverrideDate = false;
  public selectedOverrideDate = '';

  constructor(@Inject(DOCUMENT) private document: Document) {}

  ngOnInit() {
    this.currentMonth = this.monthNames[this.monthIndex];
    this.currentYear = new Date().getFullYear();
    this.renderCalendarHeader();
    this.generateCalendarDays(this.monthIndex);
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (this.availabilites) {
      this.mapAvailabilitiesInCalendar();
    }
    if (this.ordersData) {
      this.mapBookedSlots();
    }
  }

  mapAvailabilitiesInCalendar(): void {
    let i = this.calendarDays.length;
    while (--i >= 0) {
      const filterData = this.availabilites.find(
        (x) =>
          new Date(x.availabilityDate).toLocaleDateString() ===
          new Date(this.calendarDays[i].date).toLocaleDateString()
      );
      this.calendarDays[i].availability = filterData ? filterData : null;
    }
    setTimeout(() => {
      this.isLoaded = true;
    }, 700);
  }

  mapBookedSlots(): void {
    let i = this.calendarDays.length;
    while (--i >= 0) {
      const orderFilterData = this.ordersData.find(
        (x) =>
          new Date(x.orderDate).toLocaleDateString() ===
          new Date(this.calendarDays[i].date).toLocaleDateString()
      );
      this.calendarDays[i].orders = orderFilterData ? orderFilterData : null;
    }
  }

  renderCalendarHeader(): void {
    let days = [];
    for (let i = 0; i < 7; ++i) {
      days.push((i + this.weekStartIndex) % 7);
    }
    days.forEach((x: number) => {
      this.calendarWeeks.push(this.weekdayNames_sort[x]);
    });
  }

  public nextMonth() {
    this.isLoaded = false;
    this.monthIndex++;
    this.generateCalendarDays(this.monthIndex);
    this.handleMonthChange.emit(this.monthIndex);
  }

  public prevMonth() {
    this.isLoaded = false;
    this.monthIndex--;
    this.generateCalendarDays(this.monthIndex);
    this.handleMonthChange.emit(this.monthIndex);
  }

  private generateCalendarDays(monthIndex: number): void {
    this.calendarDays = [];
    const currentYear = new Date().getFullYear();
    const day: Date = new Date(currentYear,monthIndex,1);
    // let day: Date = new Date(new Date().setMonth(monthIndex));
    const monthIdx = day.getMonth();
    this.displayMonth = this.monthNames[monthIdx];
    this.displayYear = day.getFullYear();
    const startDateOfCalendar = this.getStartDateForCalendar(day);
    let dateToAdd = startDateOfCalendar;
    let filterData: Availabilities = null;
    let orderFilterData: ICalendarOrders = null;

    for (let i = 0; i <= 42; i++) {
      if (this.availabilites && this.availabilites.length > 0) {
        filterData = this.availabilites.find(
          (x) =>
            new Date(x.availabilityDate).toLocaleDateString() ===
            new Date(dateToAdd).toLocaleDateString()
        );
      }
      if (this.ordersData && this.ordersData.length > 0) {
        orderFilterData = this.ordersData.find(
          (x) =>
            new Date(x.orderDate).toLocaleDateString() ===
            new Date(dateToAdd).toLocaleDateString()
        );
      }
      this.calendarDays.push(
        new CalendarDay(
          new Date(dateToAdd),
          monthIdx,
          filterData ? filterData : null,
          orderFilterData ? orderFilterData : null
        )
      );
      dateToAdd = new Date(dateToAdd.setDate(dateToAdd.getDate() + 1));
    }
  }

  private getStartDateForCalendar(selectedDate: Date): Date {
    let lastDayOfPreviousMonth = new Date(selectedDate.setDate(0));
    let startDateOfCalendar = lastDayOfPreviousMonth;
    if (startDateOfCalendar.getDay() !== this.weekStartIndex) {
      do {
        startDateOfCalendar = new Date(
          startDateOfCalendar.setDate(startDateOfCalendar.getDate() - 1)
        );
      } while (startDateOfCalendar.getDay() !== this.weekStartIndex);
    }
    return startDateOfCalendar;
  }

  showCalendarActions(num: string, day: AvailabiltyDay): void {
    this.calendarOverlayIndex = num;
  }

  onDateOverride(event: AvailabilityChange): void {
    if (event) {
      this.calendarOverlayIndex = '';
      this.emitCalendarOverlayAction.emit(event);
    }
  }

  onOutsideClick(): void {
    this.calendarOverlayIndex = '';
  }
}
