import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GenieProfileComponent } from './genie-profile.component';

describe('GenieProfileComponent', () => {
  let component: GenieProfileComponent;
  let fixture: ComponentFixture<GenieProfileComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [GenieProfileComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GenieProfileComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
