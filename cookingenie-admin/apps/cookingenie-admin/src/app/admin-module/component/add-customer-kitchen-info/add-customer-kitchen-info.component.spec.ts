import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { AddCustomerKitchenInfoComponent } from './add-customer-kitchen-info.component';

describe('AddCustomerKitchenInfoComponent', () => {
  let component: AddCustomerKitchenInfoComponent;
  let fixture: ComponentFixture<AddCustomerKitchenInfoComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [AddCustomerKitchenInfoComponent],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AddCustomerKitchenInfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
