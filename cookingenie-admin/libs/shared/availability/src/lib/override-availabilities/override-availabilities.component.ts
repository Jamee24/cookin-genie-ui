import { Component, EventEmitter, Input, Output } from '@angular/core';
import { OverrideAvailabilityDates, WeeklyAvailability, formatTimeTo12Hour } from '@cookingenie/utility';
import {
  AVAILABILITY_UPDATE_TYPE,
  AvailabilityChange,
} from '../full-calendar/calendar.type';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-override-availabilities',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './override-availabilities.component.html',
  styleUrls: ['./override-availabilities.component.scss'],
})
export class OverrideAvailabilitiesComponent {
  @Input() overrideData: WeeklyAvailability[] = [];
  @Output() emitChanges = new EventEmitter<AvailabilityChange>();
  public formatTime = formatTimeTo12Hour;

  onRemoveOrderRide(item: OverrideAvailabilityDates): void {
    const date = new Date(item.availableDate);
    const obj = {} as AvailabilityChange;
    obj.date = date;
    obj.type = AVAILABILITY_UPDATE_TYPE.RESET;
    this.emitChanges.emit(obj);
  }
}
