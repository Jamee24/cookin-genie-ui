import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CustomizeChefSpecialCardComponent } from './customize-chef-special-card.component';

describe('CustomizeChefSpecialCardComponent', () => {
  let component: CustomizeChefSpecialCardComponent;
  let fixture: ComponentFixture<CustomizeChefSpecialCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CustomizeChefSpecialCardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CustomizeChefSpecialCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
