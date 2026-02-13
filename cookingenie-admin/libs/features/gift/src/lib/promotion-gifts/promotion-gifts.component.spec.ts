import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PromotionGiftsComponent } from './promotion-gifts.component';

describe('PromotionGiftsComponent', () => {
  let component: PromotionGiftsComponent;
  let fixture: ComponentFixture<PromotionGiftsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PromotionGiftsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PromotionGiftsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
