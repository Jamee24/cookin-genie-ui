import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ModifyTipComponent } from './modify-tip.component';

describe('ModifyTipComponent', () => {
  let component: ModifyTipComponent;
  let fixture: ComponentFixture<ModifyTipComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ModifyTipComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ModifyTipComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
