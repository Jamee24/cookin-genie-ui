import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { PrintGiftCertificationComponent } from './print-gift-certification.component';

describe('PrintGiftCertificationComponent', () => {
  let component: PrintGiftCertificationComponent;
  let fixture: ComponentFixture<PrintGiftCertificationComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [PrintGiftCertificationComponent],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PrintGiftCertificationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
