import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GenieAvailabilityComponent } from './genie-availability.component';

describe('GenieAvailabilityComponent', () => {
  let component: GenieAvailabilityComponent;
  let fixture: ComponentFixture<GenieAvailabilityComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [GenieAvailabilityComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(GenieAvailabilityComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
