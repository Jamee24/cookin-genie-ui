import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ChefSpecialsComponent } from './chef-specials.component';

describe('ChefSpecialsComponent', () => {
  let component: ChefSpecialsComponent;
  let fixture: ComponentFixture<ChefSpecialsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ChefSpecialsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ChefSpecialsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
