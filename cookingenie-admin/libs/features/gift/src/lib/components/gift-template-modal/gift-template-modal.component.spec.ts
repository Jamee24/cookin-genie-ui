import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GiftTemplateModalComponent } from './gift-template-modal.component';

describe('GiftTemplateModalComponent', () => {
  let component: GiftTemplateModalComponent;
  let fixture: ComponentFixture<GiftTemplateModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [GiftTemplateModalComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GiftTemplateModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
