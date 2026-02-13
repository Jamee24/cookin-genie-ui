import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HomeGiftExperienceComponent } from './home-gift-experience.component';

describe('HomeGiftExperienceComponent', () => {
  let component: HomeGiftExperienceComponent;
  let fixture: ComponentFixture<HomeGiftExperienceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [HomeGiftExperienceComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(HomeGiftExperienceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
