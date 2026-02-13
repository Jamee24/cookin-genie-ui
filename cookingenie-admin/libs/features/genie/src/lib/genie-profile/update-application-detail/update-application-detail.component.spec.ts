import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateApplicationDetailComponent } from './update-application-detail.component';

describe('UpdateApplicationDetailComponent', () => {
  let component: UpdateApplicationDetailComponent;
  let fixture: ComponentFixture<UpdateApplicationDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [UpdateApplicationDetailComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(UpdateApplicationDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
