import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CompletedTipComponent } from './completed-tip.component';

describe('CompletedTipComponent', () => {
  let component: CompletedTipComponent;
  let fixture: ComponentFixture<CompletedTipComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CompletedTipComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CompletedTipComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
