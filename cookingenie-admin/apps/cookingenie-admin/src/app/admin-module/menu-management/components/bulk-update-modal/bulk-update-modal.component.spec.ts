import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BulkUpdateModalComponent } from './bulk-update-modal.component';

describe('BulkUpdateModalComponent', () => {
  let component: BulkUpdateModalComponent;
  let fixture: ComponentFixture<BulkUpdateModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [BulkUpdateModalComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BulkUpdateModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
