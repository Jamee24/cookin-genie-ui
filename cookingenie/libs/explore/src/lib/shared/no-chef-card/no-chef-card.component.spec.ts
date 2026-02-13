import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NoChefCardComponent } from './no-chef-card.component';

describe('NoChefCardComponent', () => {
  let component: NoChefCardComponent;
  let fixture: ComponentFixture<NoChefCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NoChefCardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(NoChefCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
