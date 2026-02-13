import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RequestDishComponent } from './request-dish.component';

describe('RequestDishComponent', () => {
  let component: RequestDishComponent;
  let fixture: ComponentFixture<RequestDishComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RequestDishComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RequestDishComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
