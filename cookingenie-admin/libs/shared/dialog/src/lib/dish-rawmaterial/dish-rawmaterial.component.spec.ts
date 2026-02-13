import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DishRawmaterialComponent } from './dish-rawmaterial.component';

describe('DishRawmaterialComponent', () => {
  let component: DishRawmaterialComponent;
  let fixture: ComponentFixture<DishRawmaterialComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DishRawmaterialComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DishRawmaterialComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
