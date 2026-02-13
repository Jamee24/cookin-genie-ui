import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MoreComboModalComponent } from './more-combo-modal.component';

describe('MoreComboModalComponent', () => {
  let component: MoreComboModalComponent;
  let fixture: ComponentFixture<MoreComboModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MoreComboModalComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MoreComboModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
