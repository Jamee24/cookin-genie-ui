import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LocationDateOverlayComponent } from './location-date-overlay.component';

describe('LocationDateOverlayComponent', () => {
  let component: LocationDateOverlayComponent;
  let fixture: ComponentFixture<LocationDateOverlayComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LocationDateOverlayComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(LocationDateOverlayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
