import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RequestedDishesComponent } from './requested-dishes.component';

describe('RequestedDishesComponent', () => {
  let component: RequestedDishesComponent;
  let fixture: ComponentFixture<RequestedDishesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RequestedDishesComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RequestedDishesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
