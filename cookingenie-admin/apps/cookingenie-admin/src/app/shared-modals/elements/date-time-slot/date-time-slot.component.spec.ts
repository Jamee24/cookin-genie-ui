import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { DateTimeSlotComponent } from './date-time-slot.component';

describe('DateTimeSlotComponent', () => {
  let component: DateTimeSlotComponent;
  let fixture: ComponentFixture<DateTimeSlotComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [DateTimeSlotComponent],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DateTimeSlotComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
