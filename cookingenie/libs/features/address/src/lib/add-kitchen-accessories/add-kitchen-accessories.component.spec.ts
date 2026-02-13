import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AddKitchenAccessoriesComponent } from './add-kitchen-accessories.component';

describe('AddKitchenAccessoriesComponent', () => {
  let component: AddKitchenAccessoriesComponent;
  let fixture: ComponentFixture<AddKitchenAccessoriesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddKitchenAccessoriesComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AddKitchenAccessoriesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
