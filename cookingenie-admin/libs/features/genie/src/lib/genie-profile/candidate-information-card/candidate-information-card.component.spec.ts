import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CandidateInformationCardComponent } from './candidate-information-card.component';

describe('CandidateInformationCardComponent', () => {
  let component: CandidateInformationCardComponent;
  let fixture: ComponentFixture<CandidateInformationCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CandidateInformationCardComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CandidateInformationCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
