import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PurchasedGiftsComponent } from './purchased-gifts.component';

describe('PurchasedGiftsComponent', () => {
  let component: PurchasedGiftsComponent;
  let fixture: ComponentFixture<PurchasedGiftsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PurchasedGiftsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PurchasedGiftsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
