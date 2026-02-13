import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TagMasterComponent } from './tag-master.component';

describe('TagMasterComponent', () => {
  let component: TagMasterComponent;
  let fixture: ComponentFixture<TagMasterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TagMasterComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TagMasterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
