import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CandidateMenusComponent } from './candidate-menus.component';

describe('CandidateMenusComponent', () => {
  let component: CandidateMenusComponent;
  let fixture: ComponentFixture<CandidateMenusComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CandidateMenusComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CandidateMenusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
