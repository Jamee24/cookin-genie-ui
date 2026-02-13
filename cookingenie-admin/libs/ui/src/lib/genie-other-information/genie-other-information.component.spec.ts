import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { GenieOtherInformationComponent } from './genie-other-information.component';

describe('GenieOtherInformationComponent', () => {
  let component: GenieOtherInformationComponent;
  let fixture: ComponentFixture<GenieOtherInformationComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [GenieOtherInformationComponent],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(GenieOtherInformationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
