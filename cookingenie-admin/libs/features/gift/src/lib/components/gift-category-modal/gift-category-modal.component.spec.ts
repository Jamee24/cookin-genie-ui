import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GiftCategoryModalComponent } from './gift-category-modal.component';

describe('GiftCategoryModalComponent', () => {
  let component: GiftCategoryModalComponent;
  let fixture: ComponentFixture<GiftCategoryModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [GiftCategoryModalComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GiftCategoryModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
