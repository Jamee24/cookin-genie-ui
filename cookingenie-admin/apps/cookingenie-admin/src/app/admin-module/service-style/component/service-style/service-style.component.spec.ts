import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServiceStyleComponent } from './service-style.component';

describe('ServiceStyleComponent', () => {
  let component: ServiceStyleComponent;
  let fixture: ComponentFixture<ServiceStyleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ServiceStyleComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ServiceStyleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
