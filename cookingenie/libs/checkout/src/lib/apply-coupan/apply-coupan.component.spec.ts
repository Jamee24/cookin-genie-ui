import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ApplyCoupanComponent } from './apply-coupan.component';

describe('ApplyCoupanComponent', () => {
  let component: ApplyCoupanComponent;
  let fixture: ComponentFixture<ApplyCoupanComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ApplyCoupanComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ApplyCoupanComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
