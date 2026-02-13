import {
  Component,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output,
} from '@angular/core';
import { GenieAvailabilityService, WeeklyAvailability, covertDateToYYYMMDD } from '@cookingenie/utility';
import { ToastrService } from 'ngx-toastr';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import {
  AVAILABILITY_UPDATE_TYPE,
  AvailabilityChange,
} from '../full-calendar/calendar.type';
import { CommonModule } from '@angular/common';
import { WeeklyAvailabilityComponent } from '../weekly-availability/weekly-availability.component';
import { OverrideAvailabilitiesComponent } from '../override-availabilities/override-availabilities.component';
import { SkeletonLoaderComponent } from '@cookingenie/ui';

@Component({
  selector: 'app-manage-weekly-availability',
  standalone: true,
  imports: [CommonModule, WeeklyAvailabilityComponent, OverrideAvailabilitiesComponent, SkeletonLoaderComponent],
  templateUrl: './manage-weekly-availability.component.html',
  styleUrls: ['./manage-weekly-availability.component.scss'],
})
export class ManageWeeklyAvailabilityComponent implements OnInit, OnDestroy {
  @Input() genieId = '';
  @Input() weekStartIndex = 0;
  @Input() minimumSlotGap = 60;
  @Output() emitOpenOverrideCalendar = new EventEmitter<AvailabilityChange>();
  public weeklyData: WeeklyAvailability[] = [];
  public overrideData: any[] = [];
  public skeletonLoader = true;
  public isEdit = false;
  private ngUnsubscribe$ = new Subject<boolean>();

  constructor(
    private genieAvailabilityService: GenieAvailabilityService,
    private alertService: ToastrService
  ) {}

  ngOnInit() {
    this.getWeeklyAvailability();
  }

  getWeeklyAvailability(): void {
    this.genieAvailabilityService
      .getWeeklyAvailability(this.genieId)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe({
        next: (res) => {
          if (res.data) {
            this.weeklyData = [];
            this.overrideData = [];
            if (res.data.weekly && res.data.weekly.length > 0) {
              this.weeklyData = res.data.weekly;
              this.isEdit = true;
            }
            if (res.data.override && res.data.override.length > 0) {
              this.overrideData = res.data.override;
            }
            this.skeletonLoader = false;
          }
        },
        error: (error) => {
          this.skeletonLoader = false;
          this.alertService.error('Something went wrong.');
        },
      });
  }

  openOverrideAvailabilityCalendar(): void {
    const overridObj: AvailabilityChange = {
      date: null,
      type: AVAILABILITY_UPDATE_TYPE.OVERRIDE_DATE,
    };
    this.emitOpenOverrideCalendar.emit(overridObj);
  }

  onSaveChanges(event: boolean): void {
    if (event) {
      this.getWeeklyAvailability();
    }
  }

  onOverrideChanges(event: AvailabilityChange): void {
    if (event) {
      if (event.type === AVAILABILITY_UPDATE_TYPE.RESET) {
        const payloadDate = covertDateToYYYMMDD(event.date);
        this.onDeleteOverride(payloadDate);
      }
    }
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
            this.alertService.success(`Availabilty updated successfully.`);
            this.getWeeklyAvailability();
          } else {
            this.alertService.warning(res.message.message);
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
