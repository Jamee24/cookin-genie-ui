import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaymentReceiveModalComponent } from './payment-receive-modal.component';

describe('PaymentReceiveModalComponent', () => {
  let component: PaymentReceiveModalComponent;
  let fixture: ComponentFixture<PaymentReceiveModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PaymentReceiveModalComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PaymentReceiveModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
