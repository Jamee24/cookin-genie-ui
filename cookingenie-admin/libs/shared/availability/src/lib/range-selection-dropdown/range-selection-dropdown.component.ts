import { takeUntil } from 'rxjs/operators';
import { SharedService } from '@cookingenie/utility';
import {
  Component,
  Input,
  OnInit,
  Output,
  EventEmitter,
  ChangeDetectionStrategy,
} from '@angular/core';
import { Subject } from 'rxjs';
import { ToastrService } from 'ngx-toastr';
import {
  AvailableTimeDropdown,
  TimeSlot,
} from '../full-calendar/calendar.type';
import { differenceInHours } from 'date-fns';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-range-selection-dropdown',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './range-selection-dropdown.component.html',
  styleUrls: ['./range-selection-dropdown.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RangeSelectionDropdownComponent implements OnInit {
  @Input() slotsCollection: TimeSlot[] = [];
  @Input() minimumSlotGap = 60;
  @Input() removeSlotTooltipMessage = 'Remove timeslot ';
  @Input() addSlotTooltipMessage = 'Add new timeslot ';
  @Output() emitCheckSlotError = new EventEmitter<boolean>(false);
  @Output() emitSlots = new EventEmitter<any>();
  @Output() emitSlotsCollection = new EventEmitter<any>();
  public timeDropdownSlots: AvailableTimeDropdown[] = [];
  public defaultStartTime = '08:00';
  public defaultEndTime = '20:00';
  public isOverlapSlot = false;
  private ngUnsubscribe$ = new Subject();

  constructor(
    private sharedService: SharedService,
    private alertService: ToastrService
  ) {}

  ngOnInit() {
    this.sharedService
      .getTimeRange()
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        this.timeDropdownSlots = res;
      });
    if (this.slotsCollection && this.slotsCollection.length > 0) {
      this.handleEmitValidSlots(true);
    }
  }

  addNewTimeSlot(): void {
    if (this.isOverlapSlot) {
      this.alertService.warning(
        'Slots are overlapping, please change overlap slot before adding new slot'
      );
    } else if (this.checkSlotsNotEmpty(this.slotsCollection)) {
      return;
    } else {
      const newTimeSlotObj: TimeSlot = {
        startTime: '',
        endTime: '',
        isInvalid: false,
        isOverlap: false,
        isMinimumGapRequired: false,
      };
      if (this.slotsCollection.length === 0) {
        newTimeSlotObj.startTime = this.defaultStartTime;
        newTimeSlotObj.endTime = this.defaultEndTime;
        this.slotsCollection.push(newTimeSlotObj);
        this.handleEmitValidSlots();
      } else {
        this.checkBeforeAddNewSlot();
      }
    }
  }

  checkBeforeAddNewSlot(): void {
    let newTimeSlotObj: TimeSlot = {
      startTime: '',
      endTime: '',
      isInvalid: false,
      isOverlap: false,
      isMinimumGapRequired: false,
    };
    let lastObj = this.slotsCollection[this.slotsCollection.length - 1].endTime;
    const splitlastObj = lastObj.split(':');
    const date = new Date(
      new Date().getFullYear(),
      1,
      1,
      Number(splitlastObj[0]),
      Number(splitlastObj[1])
    );
    const startTime =
      this.convertTo2DigitString(this.addHoursToDate(date, 1).getHours()) +
      ':' +
      this.convertTo2DigitString(this.addHoursToDate(date, 1).getMinutes());
    const endTime =
      this.convertTo2DigitString(
        this.addHoursToDate(
          date,
          this.covertMinutesToHours(this.minimumSlotGap) + 1
        ).getHours()
      ) +
      ':' +
      this.convertTo2DigitString(
        this.addHoursToDate(
          date,
          this.covertMinutesToHours(this.minimumSlotGap) + 1
        ).getMinutes()
      );
    newTimeSlotObj.startTime = startTime;
    newTimeSlotObj.endTime = endTime;
    this.slotsCollection.push(newTimeSlotObj);
    this.checkHasOverlapSlots();
  }

  covertMinutesToHours(num: number): number {
    return num / 60;
  }

  addHoursToDate(date: Date, hours: number): Date {
    return new Date(new Date(date).setHours(date.getHours() + hours));
  }

  checkHasOverlapSlots(): void {
    this.slotsCollection.map((el, index) => {
      let _elStartTime = this.convertTimeToMinutes(el.startTime);
      let _elEndTime = this.convertTimeToMinutes(el.endTime);
      el.isOverlap = false;
      this.slotsCollection.forEach((item, idx) => {
        if (index !== idx) {
          let elStartTime = this.convertTimeToMinutes(item.startTime);
          let elEndTime = this.convertTimeToMinutes(item.endTime);

          const checkStartTime =
            this.isTimeBetween(elStartTime, _elStartTime, _elEndTime) ||
            this.isTimeBetween(elStartTime, _elEndTime, _elStartTime) ||
            this.isTimeBetween(_elStartTime, elStartTime, elEndTime) ||
            this.isTimeBetween(_elStartTime, elEndTime, elStartTime);
          const checkEndTime =
            this.isTimeBetween(elEndTime, _elStartTime, _elEndTime) ||
            this.isTimeBetween(elEndTime, _elEndTime, _elStartTime) ||
            this.isTimeBetween(_elEndTime, elStartTime, elEndTime) ||
            this.isTimeBetween(_elEndTime, elEndTime, elStartTime);
          if (checkStartTime || checkEndTime) {
            el.isOverlap = true;
          }
        }
      });
    });
    this.isOverlapSlot = this.checkAnyOverlapSlot();
    this.checkSlotError();
    const result = this.slotsCollection.some(
      (el) => el.isOverlap || el.isInvalid || el.isMinimumGapRequired
    );
    if (!result) {
      this.handleEmitValidSlots();
    }
  }

  isTimeBetween(checkTime: number, startTime: number, endTime: number) {
    return checkTime >= startTime && checkTime <= endTime;
  }

  checkAnyOverlapSlot() {
    const result = this.slotsCollection.some((el) => el.isOverlap);
    return result;
  }

  convertTimeToMinutes(time: any) {
    const [, hh, mm] = time.match(/(\d{2}):(\d{2})/);
    const minutes = Number(hh) * 60 + Number(mm);
    return minutes;
  }

  getDuplicate(arr) {
    const result = arr.reduce((unique, o) => {
      if (
        !unique.some((obj) => obj.label === o.label && obj.value === o.value)
      ) {
        unique.push(o);
      }
      return unique;
    }, []);
    return result;
  }

  convertTo2DigitString(value: string | number): string {
    return value.toLocaleString('en-US', {
      minimumIntegerDigits: 2,
      useGrouping: false,
    });
  }

  onSlotTimeChange(type: string, item: TimeSlot): void {
    let startDate = this.convertTimeToMinutes(item.startTime);
    let endDate = this.convertTimeToMinutes(item.endTime);
    let diffMintes = this.diffMinutes(startDate, endDate);
    if (startDate >= endDate) {
      item.isInvalid = true;
      item.isMinimumGapRequired = false;
      this.checkSlotError();
      return;
    } else if (diffMintes < this.minimumSlotGap) {
      item.isInvalid = false;
      item.isMinimumGapRequired = true;
      this.checkSlotError();
      return;
    } else {
      item.isInvalid = false;
      item.isMinimumGapRequired = false;
      this.checkHasOverlapSlots();
    }
  }

  diffMinutes(timeOne: number, timeTwo: number) {
    return Math.round((timeTwo - timeOne) / 60) * 60; // Can use Math.floor or Math.ceil depends up to you
  }

  removeTimeSlot(item: TimeSlot, index): void {
    this.slotsCollection.splice(index, 1);
    this.checkHasOverlapSlots();
  }

  checkSlotsNotEmpty(slotRange: TimeSlot[]): boolean {
    let addNew = false;
    slotRange.forEach((x) => {
      if (x.startTime && x.endTime) {
        let sDate = x.startTime;
        let eDate = x.endTime;
        let timeDiff = this.diffHours(sDate, eDate);
        if (timeDiff < this.minimumSlotGap / 60) {
          addNew = true;
          this.alertService.error(
            `Minimum ${
              this.minimumSlotGap / 60
            } hour gap required, between start time and end time`
          );
        } else {
          addNew = false;
        }
      } else {
        addNew = true;
        this.alertService.warning('Please select slot, before adding new slot');
        return;
      }
    });
    return addNew;
  }

  diffHours(dt1: string, dt2: string) {
    const date = new Date();
    const splitDt1 = dt1.split(':');
    const d1 = new Date(
      date.getFullYear(),
      1,
      1,
      Number(splitDt1[0]),
      Number(splitDt1[1])
    );
    const splitDt2 = dt2.split(':');
    const d2 = new Date(
      date.getFullYear(),
      1,
      1,
      Number(splitDt2[0]),
      Number(splitDt2[1])
    );
    const result = differenceInHours(d2, d1);
    return result;
  }

  checkSlotError(): void {
    const result = this.slotsCollection.some(
      (el) => el.isOverlap || el.isInvalid || el.isMinimumGapRequired
    );
    this.emitCheckSlotError.emit(result);
  }

  handleEmitValidSlots(flagged?: boolean): void {
    const slots = [...this.slotsCollection];
    const restArray = slots.map(
      ({ isInvalid, isOverlap, isMinimumGapRequired, ...rest }) => rest
    );
    if (flagged) {
      this.emitSlotsCollection.emit(restArray);
    } else {
      this.emitSlots.emit(restArray);
    }
  }
}
