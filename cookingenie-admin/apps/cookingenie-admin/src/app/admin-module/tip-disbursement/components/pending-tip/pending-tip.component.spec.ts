import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PendingTipComponent } from './pending-tip.component';

describe('PendingTipComponent', () => {
  let component: PendingTipComponent;
  let fixture: ComponentFixture<PendingTipComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PendingTipComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PendingTipComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
