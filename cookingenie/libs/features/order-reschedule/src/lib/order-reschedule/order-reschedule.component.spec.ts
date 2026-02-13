import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OrderRescheduleComponent } from './order-reschedule.component';

describe('OrderRescheduleComponent', () => {
  let component: OrderRescheduleComponent;
  let fixture: ComponentFixture<OrderRescheduleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [OrderRescheduleComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(OrderRescheduleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
