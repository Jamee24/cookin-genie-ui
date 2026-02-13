import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NoFavouriteChefsComponent } from './no-favourite-chefs.component';

describe('NoFavouriteChefsComponent', () => {
  let component: NoFavouriteChefsComponent;
  let fixture: ComponentFixture<NoFavouriteChefsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NoFavouriteChefsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(NoFavouriteChefsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
