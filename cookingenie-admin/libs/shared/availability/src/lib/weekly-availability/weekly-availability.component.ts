import { SkeletonLoaderComponent } from '@cookingenie/ui';
import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { RangeSelectionDropdownComponent } from '../range-selection-dropdown/range-selection-dropdown.component';
import { TimeSlot } from '../full-calendar/calendar.type';
import { GenieAvailabilityService, GenieService, GenieWeeklyAvailability, WeeklyAvailability, WeeklyAvailabilityInterval, ClickOutsideDirective } from '@cookingenie/utility';
import { Subject, takeUntil } from 'rxjs';
import { ToastrService } from 'ngx-toastr';
import * as _ from 'lodash';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-weekly-availability',
  standalone: true,
  imports: [CommonModule, RangeSelectionDropdownComponent, ClickOutsideDirective, FormsModule, SkeletonLoaderComponent],
  templateUrl: './weekly-availability.component.html',
  styleUrls: ['./weekly-availability.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WeeklyAvailabilityComponent implements OnInit, OnChanges{
  @ViewChild('rangeDropdownComponent')
  rangeDropdownComponent!: RangeSelectionDropdownComponent;
  @Input() genieId = '';
  @Input() weekStartIndex = 0;
  @Input() minimumSlotGap = 60;
  @Input() weeklyData: WeeklyAvailability[] = [];
  @Input() isEdit = false;
  @Output() emitApiCall = new EventEmitter<boolean>();
  public weeklyAvailabilityData = {} as GenieWeeklyAvailability;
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
  public defaultStartTime = '08:00';
  public defaultEndTime = '20:00';
  public skeletonLoader = true;
  public weekList: WeeklyAvailability[] = [];
  public showCopyWeekIdx = -1;
  public copyIntervals: WeeklyAvailabilityInterval[] = [];
  public isCopyWeek = false;
  private ngUnsubscribe$ = new Subject<boolean>();
  // public availabilityData = {} as GenieWeeklyAvailability ;

  constructor(
    private genieAvailabilityService: GenieAvailabilityService,
    private alertService: ToastrService,
    private genieService: GenieService
  ) {
    this.weeklyAvailabilityData.weekDayAvailability = [];
    this.renderWeekDays();
    // this.availabilityData.weekDayAvailability = [];
  }

  ngOnInit() {
    this.weeklyAvailabilityData.genieId = this.genieId;
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (this.weeklyData) {
      this.mapWeeklyData();
    }
  }

  renderWeekDays(): void {
    let days = [];
    for (let i = 0; i < 7; ++i) {
      days.push((i + this.weekStartIndex) % 7);
    }
    days.forEach((x: number) => {
      const obj: WeeklyAvailability = {
        weekDay: x,
        interval: [],
      };
      this.weeklyAvailabilityData.weekDayAvailability.push(obj);
    });
    days.forEach((x: number) => {
      const obj = {
        weekDay: x,
        isChecked: false,
        interval: [],
      };
      this.weekList.push(obj);
    });
  }

  mapWeeklyData(): void {
    this.weeklyData.forEach((x) => {
      this.weeklyAvailabilityData.weekDayAvailability.map((el) => {
        if (x.weekDay === el.weekDay) {
          el.isChecked = true;
          el.interval = x.interval;
          // el.interval = this.sortTimeSlots(el.interval);
        }
      });
    });
  }

  checkedWeeklyAvailability(): boolean {
    return this.weeklyAvailabilityData.weekDayAvailability.some(
      (x) => x.interval && x.interval.length > 0
    );
  }

  getValidSlots(event: any, index: number, flagged?: boolean): void {
    const interval: WeeklyAvailabilityInterval[] = event;
    this.weeklyAvailabilityData.weekDayAvailability[index].interval = [
      ...interval,
    ];
    if (
      this.weeklyAvailabilityData.weekDayAvailability[index].interval.length > 0
    ) {
      this.weeklyAvailabilityData.weekDayAvailability[index].isChecked = true;
    } else {
      this.weeklyAvailabilityData.weekDayAvailability[index].isChecked = false;
    }
    if (!flagged) {
      this.filterAndSave();
    }
    // this.weeklyAvailabilityData.weekDayAvailability[index].interval = this.sortTimeSlots(this.weeklyAvailabilityData.weekDayAvailability[index].interval);
  }

  filterAndSave(): void {
    const result: WeeklyAvailability[] =
      this.weeklyAvailabilityData.weekDayAvailability.filter(
        (x) => x.isChecked && x.interval && x.interval.length > 0
      );
    const newResult = result.map(({ isChecked, ...rest }) => rest);
    const payload: GenieWeeklyAvailability = {
      genieId: this.genieId,
      weekDayAvailability: [...newResult],
    };
    if (this.isEdit) {
      this.updateWeeklyAvailability(payload);
    } else {
      this.saveWeeklyAvailability(payload);
    }
  }

  saveWeeklyAvailability(payload: GenieWeeklyAvailability): void {
    this.genieAvailabilityService
      .saveWeeklyAvailability(payload)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe({
        next: (res) => {
          const model = {
            apicalled: true,
          };
          this.genieService.updateAllowButtonStatusSubject.next(model);
          this.alertService.success('Saved Changes.');
        },
        error: (error) => {
          this.alertService.error('Something went wrong.');
        },
      });
  }

  updateWeeklyAvailability(payload: GenieWeeklyAvailability): void {
    this.genieAvailabilityService
      .updateWeeklyAvailability(payload)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe({
        next: (res) => {
          const model = {
            apicalled: true,
          };
          this.genieService.updateAllowButtonStatusSubject.next(model);
          this.alertService.success('Saved Changes.');
          if (this.isCopyWeek) {
            this.emitApiCall.emit(true);
          }
          this.resetCopyWeekList();
        },
        error: (error) => {
          this.alertService.error('Something went wrong.');
        },
      });
  }

  onWeeklyAvailabilityChange(item: WeeklyAvailability): void {
    if (item.isChecked) {
      const obj: TimeSlot = {
        startTime: '',
        endTime: '',
        isInvalid: false,
        isOverlap: false,
      };
      obj.startTime = this.defaultStartTime;
      obj.endTime = this.defaultEndTime;
      const interval = [...item.interval, obj];
      item.interval = [...interval];
    } else {
      item.interval = [];
    }
    this.filterAndSave();
  }

  showCopyWeek(index: number, item: WeeklyAvailability): void {
    this.weekList.map((x) => (x.isChecked = false));
    this.showCopyWeekIdx = this.showCopyWeekIdx === index ? -1 : index;
    this.weekList[index].isChecked = true;
    this.copyIntervals = [...item.interval];
  }

  onOutsideClick(): void {
    this.resetCopyWeekList();
  }

  resetCopyWeekList(): void {
    this.showCopyWeekIdx = -1;
    this.weekList.map((x) => (x.isChecked = false));
    this.copyIntervals = [];
    this.isCopyWeek = false;
  }

  applyCopyWeek(): void {
    this.isCopyWeek = true;
    const result: WeeklyAvailability[] = this.weekList.reduce(
      (filtered, option) => {
        if (option.isChecked) {
          const newOption: WeeklyAvailability = {
            weekDay: option.weekDay,
            interval: [...this.copyIntervals],
          };
          filtered.push(newOption);
        }
        return filtered;
      },
      []
    );
    if (result && result.length > 1) {
      const data = _.cloneDeep(this.weeklyAvailabilityData.weekDayAvailability);
      const difference = data.reduce((acc, obj) => {
        if (
          !result.some((item) => item.weekDay === obj.weekDay) &&
          obj.interval.length > 0
        ) {
          acc.push(obj);
        }
        return acc;
      }, []);
      const payload: GenieWeeklyAvailability = {
        genieId: this.genieId,
        weekDayAvailability: [...result, ...difference],
      };
      this.updateWeeklyAvailability(payload);
    } else {
      this.resetCopyWeekList();
    }
    // this.weeklyAvailabilityData.weekDayAvailability.forEach((el, index) => {
    //   if (el.isChecked) {
    //     el.interval = this.sortTimeSlots(el.interval);
    //   }
    // });
  }


// sortTimeSlots(timeSlots: WeeklyAvailabilityInterval[]): WeeklyAvailabilityInterval[] {
//   return timeSlots.sort((a, b) => {
//     const startTimeA = this.parseTimeString(a.startTime);
//     const startTimeB = this.parseTimeString(b.startTime);
//     if (startTimeA < startTimeB) return -1;
//     if (startTimeA > startTimeB) return 1;
//     return 0;
//   });
// }

parseTimeString(time: string): number {
  const [hours] = time.split(':').map(Number);
  const amOrPm = time.slice(-2);
  let hours12 = hours;
  if (amOrPm.toLowerCase() === 'pm' && hours !== 12) {
    hours12 += 12;
  } else if (amOrPm.toLowerCase() === 'am' && hours === 12) {
    hours12 = 0;
  }
  return hours12;
}

}
