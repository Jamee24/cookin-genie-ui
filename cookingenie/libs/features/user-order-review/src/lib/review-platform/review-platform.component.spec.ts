import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReviewPlatformComponent } from './review-platform.component';

describe('ReviewPlatformComponent', () => {
  let component: ReviewPlatformComponent;
  let fixture: ComponentFixture<ReviewPlatformComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ReviewPlatformComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ReviewPlatformComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
