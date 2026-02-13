import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GenieMealPrepListComponent } from './genie-meal-prep-list.component';

describe('GenieMealPrepListComponent', () => {
  let component: GenieMealPrepListComponent;
  let fixture: ComponentFixture<GenieMealPrepListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [GenieMealPrepListComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GenieMealPrepListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
