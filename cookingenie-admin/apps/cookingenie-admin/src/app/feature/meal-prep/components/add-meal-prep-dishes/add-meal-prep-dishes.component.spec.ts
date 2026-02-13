import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddMealPrepDishesComponent } from './add-meal-prep-dishes.component';

describe('AddMealPrepDishesComponent', () => {
  let component: AddMealPrepDishesComponent;
  let fixture: ComponentFixture<AddMealPrepDishesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddMealPrepDishesComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AddMealPrepDishesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
