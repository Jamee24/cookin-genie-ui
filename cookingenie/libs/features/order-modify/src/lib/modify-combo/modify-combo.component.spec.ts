import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ModifyComboComponent } from './modify-combo.component';

describe('ModifyComboComponent', () => {
  let component: ModifyComboComponent;
  let fixture: ComponentFixture<ModifyComboComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ModifyComboComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ModifyComboComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
