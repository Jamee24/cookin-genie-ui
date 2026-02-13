import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GoogleLocationSearchComponent } from './google-location-search.component';

describe('GoogleLocationSearchComponent', () => {
  let component: GoogleLocationSearchComponent;
  let fixture: ComponentFixture<GoogleLocationSearchComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GoogleLocationSearchComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(GoogleLocationSearchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
