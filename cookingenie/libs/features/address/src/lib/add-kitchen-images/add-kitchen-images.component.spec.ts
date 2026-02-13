import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AddKitchenImagesComponent } from './add-kitchen-images.component';

describe('AddKitchenImagesComponent', () => {
  let component: AddKitchenImagesComponent;
  let fixture: ComponentFixture<AddKitchenImagesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddKitchenImagesComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AddKitchenImagesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
