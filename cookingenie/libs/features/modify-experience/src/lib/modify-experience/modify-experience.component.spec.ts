import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ModifyExperienceComponent } from './modify-experience.component';

describe('ModifyExperienceComponent', () => {
  let component: ModifyExperienceComponent;
  let fixture: ComponentFixture<ModifyExperienceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ModifyExperienceComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ModifyExperienceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
