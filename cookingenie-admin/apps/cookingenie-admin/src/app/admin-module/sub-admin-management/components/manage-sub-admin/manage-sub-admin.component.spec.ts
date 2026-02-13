import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManageSubAdminComponent } from './manage-sub-admin.component';

describe('ManageSubAdminComponent', () => {
  let component: ManageSubAdminComponent;
  let fixture: ComponentFixture<ManageSubAdminComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ManageSubAdminComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ManageSubAdminComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
