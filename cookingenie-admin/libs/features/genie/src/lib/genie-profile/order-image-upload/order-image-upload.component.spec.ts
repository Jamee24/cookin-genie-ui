import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OrderImageUploadComponent } from './order-image-upload.component';

describe('OrderImageUploadComponent', () => {
  let component: OrderImageUploadComponent;
  let fixture: ComponentFixture<OrderImageUploadComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [OrderImageUploadComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(OrderImageUploadComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
