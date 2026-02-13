import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import {
  addDays,
  addMonths,
  endOfMonth,
  endOfWeek,
  format,
  isBefore,
  isPast,
  isSameMonth,
  isToday,
  startOfMonth,
  startOfWeek,
  subMonths,
} from 'date-fns';
import {
  DEFAULT_DATE_CALENDAR_YEAR,
  DEFAULT_DATE_DAY_MONTH_YEAR,
  DEFAULT_DATE_DAY_OF_WEEK,
  DEFAULT_DATE_DAY_OF_WEEK_2,
  DEFAULT_DATE_ISO,
  DEFAULT_DATE_MONTH,
  DEFAULT_DATE_SINGLE_DAY,
  DEFAULT_DATE_YEAR_MONTH_DAY,
  DEFAULT_DATE_YEAR_MONTH_DAYS,
} from '@cookingenie/utility';
import {
  Availabilities,
  AvailabiltyDay,
} from '../full-calendar/calendar.type';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-datepicker-calendar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './datepicker-calendar.component.html',
  styleUrls: ['./datepicker-calendar.component.scss'],
})
export class DatepickerCalendarComponent implements OnInit {
  @Input() selectedDate!: Date | null;
  @Input() multiSelection = false;
  @Input() selectedOverrideDate = '';
  @Input() selectedDateCollection = [];
  @Output() emitAllSelectedDates = new EventEmitter<any>();

  public currentDate = new Date();
  public calendarHeader = [];

  public calendarDays: any[] = [];
  private startOfMonth = new Date();
  private dateOrder = [0, 1, 2, 3, 4, 5, 6];
  public calendarMonth = '';
  public calendarYear = '';
  public isCurrentMonth = false;

  constructor() {}

  ngOnInit() {
    if (this.selectedOverrideDate) {
      this.selectedDateCollection.push(this.selectedOverrideDate);
      this.emitAllSelectedDates.emit(this.selectedDateCollection);
      const splitDate = this.selectedOverrideDate.split('-');
      this.selectedDate = new Date(
        Number(splitDate[0]),
        Number(splitDate[1]) - 1,
        Number(splitDate[2]),
        0,
        0,
        0
      );
    }
    this.callInitilizeEvent();
  }

  callInitilizeEvent(): void {
    const firstDayOfMonth = this.selectedDate
      ? new Date(
          this.selectedDate.getFullYear(),
          this.selectedDate.getMonth(),
          1,
          1
        )
      : new Date(
          this.currentDate.getFullYear(),
          this.currentDate.getMonth(),
          1,
          1
        );
    this.startOfMonth = firstDayOfMonth;
    this.renderDays();
    this.renderCells();
    this.setMonthWeekName();
  }

  renderDays(): void {
    const days: any = [];
    const startDate = startOfWeek(this.currentDate);
    this.dateOrder.forEach((ele) => {
      days.push(format(addDays(startDate, ele), DEFAULT_DATE_DAY_OF_WEEK_2));
    });
    this.calendarHeader = days;
  }

  renderCells(): void {
    const monthStart = startOfMonth(this.startOfMonth);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart, { weekStartsOn: 0 });
    const endDate = endOfWeek(monthEnd, { weekStartsOn: 0 });
    const rows = [];
    let days: any = [];
    let day: any = startDate;
    let formattedDay = '';
    let formattedDate = '';

    while (day <= endDate) {
      for (let i = 0; i < 7; i++) {
        formattedDay = format(day, DEFAULT_DATE_SINGLE_DAY);
        formattedDate = format(day, DEFAULT_DATE_YEAR_MONTH_DAYS);
        const obj: any = {
          calenderDate: format(day, DEFAULT_DATE_ISO),
          date: formattedDate,
          day: formattedDay,
          weekDayName: format(day, DEFAULT_DATE_DAY_OF_WEEK),
          month: format(new Date(day), DEFAULT_DATE_MONTH),
          isPast: isPast(new Date(day)) && !isToday(new Date(day)),
          isToday: isToday(new Date(day)),
          isSameMonth: isSameMonth(day, monthStart),
          isSelected: false,
        };
        days.push(obj);
        day = addDays(day, 1);
      }
      rows.push(days);
      days = [];
    }
    this.calendarDays = rows;
  }

  setMonthWeekName(): void {
    this.calendarMonth = format(this.startOfMonth, DEFAULT_DATE_MONTH);
    this.calendarYear = format(this.startOfMonth, DEFAULT_DATE_CALENDAR_YEAR);
    this.isCurrentMonth = isBefore(new Date(this.startOfMonth), new Date());
  }

  onDateSelection(date: string): void {
    if (this.multiSelection) {
      const findIdx = this.selectedDateCollection.findIndex((x) => x === date);
      if (findIdx !== -1) {
        this.selectedDateCollection.splice(findIdx, 1);
      } else {
        this.selectedDateCollection.push(date);
      }
    } else {
      this.selectedDateCollection = [];
      this.selectedDateCollection.push(date);
    }
    this.emitAllSelectedDates.emit(this.selectedDateCollection);
  }

  prevMonth(): void {
    const newMonth = subMonths(this.startOfMonth, 1);
    this.startOfMonth = newMonth;
    this.setMonthWeekName();
    this.renderCells();
  }

  nextMonth(): void {
    const newMonth = addMonths(this.startOfMonth, 1);
    this.startOfMonth = newMonth;
    this.setMonthWeekName();
    this.renderCells();
  }

  getSelectedDate(date: Date | null): boolean {
    return this.selectedDateCollection.some((x) => x === date);
  }
}
