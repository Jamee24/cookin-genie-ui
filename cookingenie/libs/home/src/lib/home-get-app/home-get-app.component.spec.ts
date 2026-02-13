import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HomeGetAppComponent } from './home-get-app.component';

describe('HomeGetAppComponent', () => {
  let component: HomeGetAppComponent;
  let fixture: ComponentFixture<HomeGetAppComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [HomeGetAppComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(HomeGetAppComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
