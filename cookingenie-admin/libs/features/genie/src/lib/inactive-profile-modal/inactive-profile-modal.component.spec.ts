import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InactiveProfileModalComponent } from './inactive-profile-modal.component';

describe('InactiveProfileModalComponent', () => {
  let component: InactiveProfileModalComponent;
  let fixture: ComponentFixture<InactiveProfileModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [InactiveProfileModalComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(InactiveProfileModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
