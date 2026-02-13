import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomSmsComponent } from './custom-sms.component';

describe('CustomSmsComponent', () => {
  let component: CustomSmsComponent;
  let fixture: ComponentFixture<CustomSmsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CustomSmsComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CustomSmsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
