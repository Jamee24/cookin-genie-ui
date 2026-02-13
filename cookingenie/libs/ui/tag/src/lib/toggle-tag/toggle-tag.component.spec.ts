import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ToggleTagComponent } from './toggle-tag.component';

describe('ToggleTagComponent', () => {
  let component: ToggleTagComponent;
  let fixture: ComponentFixture<ToggleTagComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ToggleTagComponent]
    });
    fixture = TestBed.createComponent(ToggleTagComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
