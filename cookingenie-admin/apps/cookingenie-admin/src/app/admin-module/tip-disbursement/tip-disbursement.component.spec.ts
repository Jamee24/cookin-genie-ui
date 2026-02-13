import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TipDisbursementComponent } from './tip-disbursement.component';

describe('TipDisbursementComponent', () => {
  let component: TipDisbursementComponent;
  let fixture: ComponentFixture<TipDisbursementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TipDisbursementComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TipDisbursementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
