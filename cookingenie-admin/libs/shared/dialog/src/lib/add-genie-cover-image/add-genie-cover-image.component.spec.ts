import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddGenieCoverImageComponent } from './add-genie-cover-image.component';

describe('AddGenieCoverImageComponent', () => {
  let component: AddGenieCoverImageComponent;
  let fixture: ComponentFixture<AddGenieCoverImageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddGenieCoverImageComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AddGenieCoverImageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
