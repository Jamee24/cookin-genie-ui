import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { AddGenieIntroductionVideoComponent } from './add-genie-introduction-video.component';

describe('AddGenieIntroductionVideoComponent', () => {
  let component: AddGenieIntroductionVideoComponent;
  let fixture: ComponentFixture<AddGenieIntroductionVideoComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [AddGenieIntroductionVideoComponent],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AddGenieIntroductionVideoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
