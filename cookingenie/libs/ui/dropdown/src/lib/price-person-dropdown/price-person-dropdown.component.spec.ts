import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PricePersonDropdownComponent } from './price-person-dropdown.component';

describe('PricePersonDropdownComponent', () => {
  let component: PricePersonDropdownComponent;
  let fixture: ComponentFixture<PricePersonDropdownComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PricePersonDropdownComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PricePersonDropdownComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
