import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CandidateHeaderInfoComponent } from './candidate-header-info.component';

describe('CandidateHeaderInfoComponent', () => {
  let component: CandidateHeaderInfoComponent;
  let fixture: ComponentFixture<CandidateHeaderInfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CandidateHeaderInfoComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CandidateHeaderInfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
