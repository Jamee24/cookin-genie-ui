import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { AdminFilterOrderComponent } from './admin-filter-order.component';

describe('AdminFilterOrderComponent', () => {
  let component: AdminFilterOrderComponent;
  let fixture: ComponentFixture<AdminFilterOrderComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [AdminFilterOrderComponent],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AdminFilterOrderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
