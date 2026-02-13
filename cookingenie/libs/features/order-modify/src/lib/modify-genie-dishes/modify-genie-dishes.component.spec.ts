import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ModifyGenieDishesComponent } from './modify-genie-dishes.component';

describe('ModifyGenieDishesComponent', () => {
  let component: ModifyGenieDishesComponent;
  let fixture: ComponentFixture<ModifyGenieDishesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ModifyGenieDishesComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ModifyGenieDishesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
