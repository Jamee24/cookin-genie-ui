import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddGenieBankAccountComponent } from './add-genie-bank-account.component';

describe('AddGenieBankAccountComponent', () => {
  let component: AddGenieBankAccountComponent;
  let fixture: ComponentFixture<AddGenieBankAccountComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddGenieBankAccountComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AddGenieBankAccountComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
