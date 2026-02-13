import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { MoreDishesModalComponent } from './more-dishes-modal.component';

describe('MoreDishesModalComponent', () => {
  let component: MoreDishesModalComponent;
  let fixture: ComponentFixture<MoreDishesModalComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [MoreDishesModalComponent],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(MoreDishesModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
