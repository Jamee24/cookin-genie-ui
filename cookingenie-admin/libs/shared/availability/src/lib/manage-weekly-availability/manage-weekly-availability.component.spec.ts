/* tslint:disable:no-unused-variable */
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { DebugElement } from '@angular/core';

import { ManageWeeklyAvailabilityComponent } from './manage-weekly-availability.component';

describe('ManageWeeklyAvailabilityComponent', () => {
  let component: ManageWeeklyAvailabilityComponent;
  let fixture: ComponentFixture<ManageWeeklyAvailabilityComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ManageWeeklyAvailabilityComponent],
    }).compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ManageWeeklyAvailabilityComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
