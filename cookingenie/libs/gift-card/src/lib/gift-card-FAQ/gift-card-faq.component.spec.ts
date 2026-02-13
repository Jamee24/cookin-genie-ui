import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GiftCardFAQComponent } from './gift-card-faq.component';

describe('GiftCardFAQComponent', () => {
  let component: GiftCardFAQComponent;
  let fixture: ComponentFixture<GiftCardFAQComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GiftCardFAQComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(GiftCardFAQComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
