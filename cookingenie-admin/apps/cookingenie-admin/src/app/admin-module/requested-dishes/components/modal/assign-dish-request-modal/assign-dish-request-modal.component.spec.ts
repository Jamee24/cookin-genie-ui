import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssignDishRequestModalComponent } from './assign-dish-request-modal.component';

describe('AssignDishRequestModalComponent', () => {
  let component: AssignDishRequestModalComponent;
  let fixture: ComponentFixture<AssignDishRequestModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AssignDishRequestModalComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AssignDishRequestModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
