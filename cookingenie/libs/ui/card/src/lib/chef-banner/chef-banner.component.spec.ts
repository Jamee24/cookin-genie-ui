import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ChefBannerComponent } from './chef-banner.component';

describe('ChefBannerComponent', () => {
  let component: ChefBannerComponent;
  let fixture: ComponentFixture<ChefBannerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChefBannerComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ChefBannerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
