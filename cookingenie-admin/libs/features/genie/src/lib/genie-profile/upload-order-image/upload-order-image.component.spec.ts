import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { UploadOrderImageComponent } from './upload-order-image.component';

describe('UploadOrderImageComponent', () => {
  let component: UploadOrderImageComponent;
  let fixture: ComponentFixture<UploadOrderImageComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [UploadOrderImageComponent],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(UploadOrderImageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
