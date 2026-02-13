import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChangeGenieComponent } from './change-genie.component';

describe('ChangeGenieComponent', () => {
  let component: ChangeGenieComponent;
  let fixture: ComponentFixture<ChangeGenieComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ChangeGenieComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ChangeGenieComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
