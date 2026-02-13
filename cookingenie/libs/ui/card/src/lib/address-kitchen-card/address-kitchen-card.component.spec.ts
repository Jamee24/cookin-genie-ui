import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AddressKitchenCardComponent } from './address-kitchen-card.component';

describe('AddressKitchenCardComponent', () => {
  let component: AddressKitchenCardComponent;
  let fixture: ComponentFixture<AddressKitchenCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddressKitchenCardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AddressKitchenCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
