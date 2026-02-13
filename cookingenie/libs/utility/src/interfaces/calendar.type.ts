export interface CalendarModel {
  calenderDate?: string;
  date?: string;
  day?: string;
  weekDayName?: string;
  month?: string;
  isPast?: boolean;
  isFuture?:boolean;
  isToday?: boolean;
  isSameMonth?: boolean;
  avilableDate?: string;
}

export interface CalendarAvailability {
  calenderDate: string;
  weekDayName?: string;
  date: string;
  month?: string;
  day?: number;
}

export interface CalendarSelectionModal {
  date: Date;
  dateDiff: number;
}

export interface TimeSlot {
  value: string;
  id: string;
  className?: null;
  timeSlotInHour: number;
  isSelected?: boolean;
}
