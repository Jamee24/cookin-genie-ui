import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ChefSpecialCardComponent } from './chef-special-card.component';

describe('ChefSpecialCardComponent', () => {
  let component: ChefSpecialCardComponent;
  let fixture: ComponentFixture<ChefSpecialCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ChefSpecialCardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ChefSpecialCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
