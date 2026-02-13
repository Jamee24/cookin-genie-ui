import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GiftPopularComponent } from './gift-popular.component';

describe('GiftPopularComponent', () => {
  let component: GiftPopularComponent;
  let fixture: ComponentFixture<GiftPopularComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GiftPopularComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(GiftPopularComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
