import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComboMenusComponent } from './combo-menus.component';

describe('ComboMenusComponent', () => {
  let component: ComboMenusComponent;
  let fixture: ComponentFixture<ComboMenusComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ComboMenusComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ComboMenusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
