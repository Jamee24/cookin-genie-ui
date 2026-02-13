import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ModifyMealPrepComponent } from './modify-meal-prep.component';

describe('ModifyMealPrepComponent', () => {
  let component: ModifyMealPrepComponent;
  let fixture: ComponentFixture<ModifyMealPrepComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ModifyMealPrepComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ModifyMealPrepComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
