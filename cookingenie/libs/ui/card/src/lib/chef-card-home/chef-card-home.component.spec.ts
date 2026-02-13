import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ChefCardHomeComponent } from './chef-card-home.component';

describe('ChefCardHomeComponent', () => {
  let component: ChefCardHomeComponent;
  let fixture: ComponentFixture<ChefCardHomeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChefCardHomeComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ChefCardHomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
