import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MealPrepCardComponent } from './meal-prep-card.component';

describe('MealPrepCardComponent', () => {
  let component: MealPrepCardComponent;
  let fixture: ComponentFixture<MealPrepCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MealPrepCardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(MealPrepCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
