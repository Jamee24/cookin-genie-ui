import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MealPrepDishesListComponent } from './meal-prep-dishes-list.component';

describe('MealPrepDishesListComponent', () => {
  let component: MealPrepDishesListComponent;
  let fixture: ComponentFixture<MealPrepDishesListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MealPrepDishesListComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MealPrepDishesListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
