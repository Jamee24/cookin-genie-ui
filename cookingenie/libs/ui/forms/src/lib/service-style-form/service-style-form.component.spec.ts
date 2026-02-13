import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ServiceStyleFormComponent } from './service-style-form.component';

describe('ServiceStyleFormComponent', () => {
  let component: ServiceStyleFormComponent;
  let fixture: ComponentFixture<ServiceStyleFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServiceStyleFormComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ServiceStyleFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
