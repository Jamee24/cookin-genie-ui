import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ModifyComboListComponent } from './modify-combo-list.component';

describe('ModifyComboListComponent', () => {
  let component: ModifyComboListComponent;
  let fixture: ComponentFixture<ModifyComboListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ModifyComboListComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ModifyComboListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
