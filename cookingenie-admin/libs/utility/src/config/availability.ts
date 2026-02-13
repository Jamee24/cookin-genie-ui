export interface GenieWeeklyAvailability {
  genieId: string;
  weekDayAvailability: WeeklyAvailability[];
}

export interface WeeklyAvailability {
  weekName?: string;
  isChecked?: boolean;
  weekDay: number;
  availableDate?: string;
  interval: WeeklyAvailabilityInterval[];
}

export interface WeeklyAvailabilityInterval {
  startTime: string;
  endTime: string;
}

export interface CopyWeeks {
  weekDay: number;
  isChecked?: boolean;
  interval?: WeeklyAvailabilityInterval[];
}

export interface OverrideAvailability {
  genieId: string;
  overrideDates: OverrideAvailabilityDates[];
}

export interface OverrideAvailabilityDates {
  availabilityDate: string;
  weekDay: number;
  isUnavailable: boolean;
  availableDate?: string;
  interval: WeeklyAvailabilityInterval[];
}

export interface SingleWeekdayAvailability {
  genieId: string;
  weekday: number;
  interval: WeeklyAvailabilityInterval[];
}
