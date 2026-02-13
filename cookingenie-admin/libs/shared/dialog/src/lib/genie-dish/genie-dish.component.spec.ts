import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GenieDishComponent } from './genie-dish.component';

describe('GenieDishComponent', () => {
  let component: GenieDishComponent;
  let fixture: ComponentFixture<GenieDishComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [GenieDishComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GenieDishComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
