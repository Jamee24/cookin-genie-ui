import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ChefAppComponent } from './chef-app.component';

describe('ChefAppComponent', () => {
  let component: ChefAppComponent;
  let fixture: ComponentFixture<ChefAppComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChefAppComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ChefAppComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
