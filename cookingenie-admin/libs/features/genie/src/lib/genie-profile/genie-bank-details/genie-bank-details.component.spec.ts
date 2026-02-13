import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GenieBankDetailsComponent } from './genie-bank-details.component';

describe('GenieBankDetailsComponent', () => {
  let component: GenieBankDetailsComponent;
  let fixture: ComponentFixture<GenieBankDetailsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [GenieBankDetailsComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GenieBankDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
