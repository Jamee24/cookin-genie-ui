import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UserDietaryComponent } from './user-dietary.component';

describe('UserDietaryComponent', () => {
  let component: UserDietaryComponent;
  let fixture: ComponentFixture<UserDietaryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [UserDietaryComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(UserDietaryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
