import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GuestReferralComponent } from './guest-referral.component';

describe('GuestReferralComponent', () => {
  let component: GuestReferralComponent;
  let fixture: ComponentFixture<GuestReferralComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GuestReferralComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(GuestReferralComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
