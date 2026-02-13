import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MealPrepListComponent } from './meal-prep-list.component';

describe('MealPrepListComponent', () => {
  let component: MealPrepListComponent;
  let fixture: ComponentFixture<MealPrepListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MealPrepListComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MealPrepListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
