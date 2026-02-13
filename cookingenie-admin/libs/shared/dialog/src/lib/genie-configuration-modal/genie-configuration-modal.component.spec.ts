import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GenieConfigurationModalComponent } from './genie-configuration-modal.component';

describe('GenieConfigurationModalComponent', () => {
  let component: GenieConfigurationModalComponent;
  let fixture: ComponentFixture<GenieConfigurationModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [GenieConfigurationModalComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GenieConfigurationModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
