export enum AVAILABILITY_UPDATE_TYPE {
  OVERRIDE_DATE,
  OVERRIDE_ALL_WEEK,
  RESET,
  UNAVAILABLE_DATE,
}

export class CalendarDay {
  date: Date;
  weekDay: number;
  title?: string;
  isPastDate: boolean;
  isToday: boolean;
  isCalendarMonth: boolean;
  availability: Availabilities | null;
  orders?: ICalendarOrders | null;

  constructor(
    d: Date,
    month?: number,
    data?: Availabilities,
    order?: ICalendarOrders
  ) {
    this.date = d;
    this.weekDay = d.getDay();
    this.isPastDate = d.setHours(0, 0, 0, 0) < new Date().setHours(0, 0, 0, 0);
    this.isToday = d.setHours(0, 0, 0, 0) === new Date().setHours(0, 0, 0, 0);
    this.isCalendarMonth = d.getMonth() === month;
    this.availability = data ? data : null;
    this.orders = order ? order : null;
  }
  getDateString(): string {
    return this.date.toISOString().split('T')[0];
  }
}

export type WeekStartNumber = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export interface AvailabiltyDay {
  availability: Availabilities | null;
  date: Date;
}

export interface Availabilities {
  availabilityDate: string;
  interval: AvailabilitesIntervals[];
  bookedSlots?: AvailabilitesBookedSlots[];
  weekDay: string;
  isOverride: boolean;
  isUnavailable: boolean;
}

export interface AvailabilitesIntervals {
  startTime: string;
  endTime: string;
}

export interface AvailabilitesBookedSlots {
  startTime: string;
  endTime: string;
}

export interface AvailabilityChange {
  date: Date | null;
  type: number | string;
  weekDayName?: string;
  weekDay?: number;
  interval?: AvailabilitesIntervals[];
}

export interface AvailableTimeDropdown {
  value: string;
  label: string;
  sequenceNumber?: string | number;
  id?: string;
}

export interface TimeSlot {
  startTime: string;
  endTime: string;
  isInvalid?: boolean;
  isOverlap?: boolean;
  isMinimumGapRequired?: boolean;
}

export interface ICalendarOrders {
  orderDate: string;
  orderDetails: ICalendarOrderDetails[];
}

export interface ICalendarOrderDetails {
  orderId: string;
  orderNo: string;
  customerName: string;
  orderStartTime: string;
  orderEndTime: string;
}

export interface ICalendarBookedSlots {
  availabilityDate: string;
  bookedSlots?: AvailabilitesBookedSlots[];
}
