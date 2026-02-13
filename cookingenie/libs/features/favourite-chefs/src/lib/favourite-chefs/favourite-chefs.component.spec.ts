import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FavouriteChefsComponent } from './favourite-chefs.component';

describe('FavouriteChefsComponent', () => {
  let component: FavouriteChefsComponent;
  let fixture: ComponentFixture<FavouriteChefsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FavouriteChefsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FavouriteChefsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
