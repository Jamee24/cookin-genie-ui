/* eslint-disable @typescript-eslint/no-explicit-any */
import { Component, EventEmitter, Input, Output } from '@angular/core';
import {
  AVAILABILITY_UPDATE_TYPE,
  AvailabilitesIntervals,
  AvailabilityChange,
} from '../calendar.type';
import { cloneDeep } from 'lodash-es';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-calendar-actions',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './calendar-actions.component.html',
  styleUrls: ['./calendar-actions.component.scss'],
})
export class CalendarActionsComponent {
  @Input() weekDayName = '';
  @Input() weekDay = 0;
  @Input() selectedDate: Date | null = null;
  @Input() interval: AvailabilitesIntervals[] = [];
  @Input() isOverride = false;
  @Input() isUnavailable = false;
  @Output() emitUpdateDate = new EventEmitter<any>();

  updateAvailabilityDate(): void {
    const interval = cloneDeep(this.interval);
    const obj = {} as AvailabilityChange;
    obj.date = this.selectedDate;
    obj.type = AVAILABILITY_UPDATE_TYPE.OVERRIDE_DATE;
    obj.interval = interval ? interval : [];
    this.emitUpdateDate.emit(obj);
  }

  updateWeekDay(): void {
    const interval = cloneDeep(this.interval);
    const obj = {} as AvailabilityChange;
    obj.weekDayName = this.weekDayName;
    obj.weekDay = this.weekDay;
    obj.type = AVAILABILITY_UPDATE_TYPE.OVERRIDE_ALL_WEEK;
    obj.interval = interval ? interval : [];
    this.emitUpdateDate.emit(obj);
  }

  resetToWeeklyHours(): void {
    const obj = {} as AvailabilityChange;
    obj.date = this.selectedDate;
    obj.type = AVAILABILITY_UPDATE_TYPE.RESET;
    this.emitUpdateDate.emit(obj);
  }

  markUnavailabile(): void {
    const obj = {} as AvailabilityChange;
    obj.date = this.selectedDate;
    obj.type = AVAILABILITY_UPDATE_TYPE.UNAVAILABLE_DATE;
    obj.interval = [];
    this.emitUpdateDate.emit(obj);
  }
}
