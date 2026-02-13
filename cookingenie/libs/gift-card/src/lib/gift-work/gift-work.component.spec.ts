import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GiftWorkComponent } from './gift-work.component';

describe('GiftWorkComponent', () => {
  let component: GiftWorkComponent;
  let fixture: ComponentFixture<GiftWorkComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GiftWorkComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(GiftWorkComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
