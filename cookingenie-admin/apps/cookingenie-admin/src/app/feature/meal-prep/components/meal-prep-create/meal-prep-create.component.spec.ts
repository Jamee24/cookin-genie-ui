import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MealPrepCreateComponent } from './meal-prep-create.component';

describe('MealPrepCreateComponent', () => {
  let component: MealPrepCreateComponent;
  let fixture: ComponentFixture<MealPrepCreateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MealPrepCreateComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MealPrepCreateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
