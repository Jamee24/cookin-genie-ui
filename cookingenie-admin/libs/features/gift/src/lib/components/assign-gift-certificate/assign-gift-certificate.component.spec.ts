import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssignGiftCertificateComponent } from './assign-gift-certificate.component';

describe('AssignGiftCertificateComponent', () => {
  let component: AssignGiftCertificateComponent;
  let fixture: ComponentFixture<AssignGiftCertificateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AssignGiftCertificateComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AssignGiftCertificateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
