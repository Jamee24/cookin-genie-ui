import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddGiftCertificateComponent } from './add-gift-certificate.component';

describe('AddGiftCertificateComponent', () => {
  let component: AddGiftCertificateComponent;
  let fixture: ComponentFixture<AddGiftCertificateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddGiftCertificateComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AddGiftCertificateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
