import { OnChanges, SimpleChanges } from '@angular/core';
/* eslint-disable @typescript-eslint/no-explicit-any */
import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import {
  format,
  startOfWeek,
  addDays,
  startOfMonth,
  endOfMonth,
  endOfWeek,
  isSameMonth,
  isSameDay,
  addMonths,
  subMonths,
  subDays,
  getMonth,
  isPast,
  isToday,
  isBefore,
  parse,
  isFuture,
  isThisMonth,
  isThisYear,
  isAfter,
} from "date-fns";
import { ButtonModule } from '@cookingenie/button';
import { IconsComponent } from '@cookingenie/icons';
import { ToggleTagComponent } from '@cookingenie/tag';
import { DEFAULT_DATE_DAY_OF_WEEK, DEFAULT_DATE_DAY_MONTH_YEAR, DEFAULT_DATE_ISO, DEFAULT_DATE_MONTH, DEFAULT_DATE_SINGLE_DAY, DEFAULT_DATE_YEAR_MONTH_DAY, DEFAULT_DATE_YEAR_MONTH_DAYS, DEFAULT_DATE_DAY_OF_WEEK_2, DEFAULT_DATE_CALENDAR_YEAR, CalendarAvailability, CalendarSelectionModal, CalendarModel } from '@cookingenie/utility';

interface IYearRange{
  year:string;
  isDisabled:boolean
  isCurrentYear:boolean
  isSelected:boolean
}

@Component({
  selector: 'cg-calendar',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, IconsComponent, ButtonModule, ToggleTagComponent],
  templateUrl: './calendar.component.html',
  styleUrls: ['./calendar.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CalendarComponent implements OnInit, OnChanges {

  @Input() selectedDate!: Date | null;
  @Input() availability: CalendarAvailability[] = [];
  @Input() isAvailabilityCheck = false;
  @Input() showDateDiff = false;
  @Input() allowPreviousData = false;
  @Input() allowFutureDates = true;
  @Input() orderScheduleDate!: Date | null;
  @Input() variationsModel = 0;
  @Input() isMonthChange = false;
  @Input() showYearPicker=false;
  @Input() yearRange=16;
  @Input() startYearLimit=100;
  @Output() emitSelectDateEvent = new EventEmitter<CalendarSelectionModal>();
  @Output() emitMonthChange = new EventEmitter<Date>();
  @Input() set setSelectedDate(value: Date | null) {
    this.selectedDate = value ? value : null;
  }
  public currentDate = new Date();
  // public dateOrder = [1, 2, 3, 4, 5, 6, 0];
  public dateOrder = [0, 1, 2, 3, 4, 5, 6];

  public calendarMonth = '';
  public calendarYear = '';
  public calendarHeader = [];
  public calendarBodyRow: any[] = [];
  public isCurrentMonth = false;
  public startOfMonth = new Date();
  public showYears=false;
  public yearList!:IYearRange[];
  public isMaxYear=false;

  // public variationsModel = 0;
  public dateVariation = [
    { id: 0, label: 'Exact Date', isSelected: true, value: 0 },
    { id: 1, label: '1', isSelected: false, value: 1 },
    { id: 2, label: '2', isSelected: false, value: 2 },
    { id: 3, label: '3', isSelected: false, value: 3 }
  ]

  ngOnInit(): void {
    this.callEvents();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes) {
      this.callEvents();
    }
  }

  callEvents(): void {
    if (this.orderScheduleDate) {
      this.selectedDate = new Date(this.orderScheduleDate);
    }
    if (!this.isMonthChange) {
      this.getCheckAvailabilty();
    }
    this.setMonthWeekName();
    this.renderDays();
    this.renderCells();
    this.generateYearList(this.calendarYear);
  }

  getCheckAvailabilty() {
    if (this.isAvailabilityCheck && this.availability.length > 0) {
      const newDate = this.selectedDate || parse(this.availability[0].date, 'MM/dd/yyyy', new Date());
      const firstDayOfMonth = new Date(newDate.getFullYear(), newDate.getMonth(), 1, 1);
      this.startOfMonth = firstDayOfMonth;
    } else {
      const firstDayOfMonth = this.selectedDate ? new Date(this.selectedDate.getFullYear(), this.selectedDate.getMonth(), 1, 1) : new Date(this.currentDate.getFullYear(), this.currentDate.getMonth(), 1, 1);
      this.startOfMonth = firstDayOfMonth;
    }

  }

  setMonthWeekName(): void {
    this.calendarMonth = format(this.startOfMonth, DEFAULT_DATE_MONTH);
    this.calendarYear = format(this.startOfMonth, DEFAULT_DATE_CALENDAR_YEAR);
    this.isCurrentMonth = isBefore(new Date(this.startOfMonth), new Date());
    this.isMaxYear= this.showYearPicker && parseInt(this.calendarYear) <=( new Date().getFullYear() - this.startYearLimit) && (new Date(this.startOfMonth).getMonth()==0);
    if(this.allowPreviousData){
      this.isCurrentMonth=isThisMonth(this.startOfMonth);
    }
  }

  renderDays(): void {
    // const dateFormat = DEFAULT_DATE_DAY_OF_WEEK_2;
    const days: any = [];
    const startDate = startOfWeek(this.currentDate);
    this.dateOrder.forEach((ele) => {
      days.push(format(addDays(startDate, ele), DEFAULT_DATE_DAY_OF_WEEK_2));
    });
    this.calendarHeader = days;
  };

  renderCells(): void {
    const monthStart = startOfMonth(this.startOfMonth);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart, { weekStartsOn: 0 });
    const endDate = endOfWeek(monthEnd, { weekStartsOn: 0 });
    // const dateFormat = "d";
    const rows = [];
    let days: any = [];
    let day: any = startDate;
    let compliedDate = "";
    let formattedDay = "";
    let formattedDate = "";

    while (day <= endDate) {
      for (let i = 0; i < 7; i++) {
        formattedDay = format(day, DEFAULT_DATE_SINGLE_DAY);
        compliedDate = format(day, DEFAULT_DATE_YEAR_MONTH_DAY);
        formattedDate = format(day, DEFAULT_DATE_DAY_MONTH_YEAR);
        let filterData: any;
        if (this.availability && this.availability.length > 0) {
          filterData = this.availability.find((x: any) => format(new Date(x.calenderDate), DEFAULT_DATE_YEAR_MONTH_DAYS) === format(day, DEFAULT_DATE_YEAR_MONTH_DAYS));
        }
        const obj: CalendarModel = {
          calenderDate: format(day, DEFAULT_DATE_ISO),
          date: formattedDate,
          day: formattedDay,
          weekDayName: format(day, DEFAULT_DATE_DAY_OF_WEEK),
          month: format(new Date(day), DEFAULT_DATE_MONTH),
          isPast: isPast(new Date(day)) && !isToday(new Date(day)),
          isFuture:isFuture(new Date(day)),
          isToday: isToday(new Date(day)),
          isSameMonth: isSameMonth(day, monthStart),
          avilableDate: filterData ? format(new Date(filterData.calenderDate), DEFAULT_DATE_DAY_MONTH_YEAR) : '',
        }
        days.push(obj)
        day = addDays(day, 1);
      };

      rows.push(days);
      days = [];
    }
    this.calendarBodyRow = rows;
  };

  prevMonth(): void {
    this.isMonthChange = true;
    const newMonth = subMonths(this.startOfMonth, 1);
    this.startOfMonth = newMonth;
    this.setMonthWeekName();
    this.renderCells();
    this.emitMonthChange.emit(this.startOfMonth);
  };
  nextMonth(): void {
    this.isMonthChange = true;
    const newMonth = addMonths(this.startOfMonth, 1);
    this.startOfMonth = newMonth;
    this.setMonthWeekName();
    this.renderCells();
    this.emitMonthChange.emit(this.startOfMonth);
  };

  onDateSelection(date: Date): void {
    const obj = {
      date: date,
      dateDiff: this.variationsModel,
    }
    this.emitSelectDateEvent.emit(obj);
    this.selectedDate = new Date(date);
  }

  onSelectDateDiff(): void {
    if (this.selectedDate) {
      const obj = {
        date: this.selectedDate,
        dateDiff: this.variationsModel,
      }
      this.emitSelectDateEvent.emit(obj);
    }
  }
  // isAfter(new Date(yearValue).getFullYear(),currentYear);
  generateYearList(year: string): IYearRange[] {
    const startYear = parseInt(year)-(this.yearRange/2);
    const currentYear = new Date().getFullYear();
    this.yearList= Array.from({ length: this.yearRange }, (_, i) => {
      const yearValue = format(new Date((startYear + i), 0, 1), DEFAULT_DATE_CALENDAR_YEAR);
      // const isDisabled = parseInt(yearValue) < (new Date().getFullYear() - this.startYearLimit) || (!this.allowFutureDates && parseInt(yearValue) > currentYear) ||  (!this.allowPreviousData && parseInt(yearValue) < currentYear);
      const isDisabled = isBefore(new Date(yearValue).getFullYear() , new Date().getFullYear() - this.startYearLimit) || (!this.allowFutureDates && isAfter(new Date(yearValue).getFullYear(),currentYear)) ||  (!this.allowPreviousData && isBefore(new Date(yearValue).getFullYear(),currentYear));
      const isCurrentYear=isThisYear(new Date(yearValue));
      const isSelected=this.selectedDate ? (format(this.selectedDate, DEFAULT_DATE_CALENDAR_YEAR)==yearValue):false;
      return { year: yearValue, isDisabled,isCurrentYear,isSelected };
    });
    return this.yearList;
  }

  selectYear(year:string):void{
    this.calendarYear=year;
    this.showYears=false;
    const month = this.startOfMonth.getMonth(); 
    const date = this.startOfMonth.getDate(); 
    this.startOfMonth = new Date(Number(year), month, date);
    this.setMonthWeekName();
    this.renderCells();
  }

  toggleYearPicker(event: Event): void {
    event.stopPropagation();
    if(!this.showYearPicker){
      return;
    }
    this.showYears = !this.showYears;
    this.generateYearList(this.calendarYear);
  }

  prevYear():void{
    const year=parseInt(this.calendarYear)-this.yearRange;
    this.calendarYear=format(new Date(year,0,1),DEFAULT_DATE_CALENDAR_YEAR);
    this.generateYearList(this.calendarYear);
  }

  nextYear():void{
    const year=parseInt(this.calendarYear)+this.yearRange;
    this.calendarYear=format(new Date(year,0,1),DEFAULT_DATE_CALENDAR_YEAR);
    this.generateYearList(this.calendarYear);
  }

  get formatSelectedDate() {
    return this.selectedDate ? format(this.selectedDate, DEFAULT_DATE_DAY_MONTH_YEAR) : '';
  }

  get disablePrevYear(): boolean {
    const currentYear = new Date().getFullYear(); 
    if(!this.allowPreviousData){
      return isBefore(new Date(this.yearList[0].year).getFullYear(),currentYear) || isThisYear(new Date(this.yearList[0].year));
    }   
    if(this.startYearLimit!=0){
    return parseInt(this.yearList[0].year) <=( new Date().getFullYear() - this.startYearLimit);
  }
    return false;
  }

  get disableFutureYear(): boolean {
    const currentYear = new Date().getFullYear();    
    if (!this.allowFutureDates) {      
      return isAfter(new Date(this.yearList[this.yearList.length-1].year).getFullYear(),currentYear) || isThisYear(new Date(this.yearList[this.yearList.length-1].year)) ;
    }
    return false;
  }
}
