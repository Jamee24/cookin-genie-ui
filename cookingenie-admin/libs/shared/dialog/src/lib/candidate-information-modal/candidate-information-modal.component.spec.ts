import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CandidateInformationModalComponent } from './candidate-information-modal.component';

describe('CandidateInformationModalComponent', () => {
  let component: CandidateInformationModalComponent;
  let fixture: ComponentFixture<CandidateInformationModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CandidateInformationModalComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CandidateInformationModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
