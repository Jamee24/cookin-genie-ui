import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RequestAdvancePaymentComponent } from './request-advance-payment.component';

describe('RequestAdvancePaymentComponent', () => {
  let component: RequestAdvancePaymentComponent;
  let fixture: ComponentFixture<RequestAdvancePaymentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RequestAdvancePaymentComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RequestAdvancePaymentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
