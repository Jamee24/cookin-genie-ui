import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HomeHowItWorkComponent } from './home-how-it-work.component';

describe('HomeHowItWorkComponent', () => {
  let component: HomeHowItWorkComponent;
  let fixture: ComponentFixture<HomeHowItWorkComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [HomeHowItWorkComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(HomeHowItWorkComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
