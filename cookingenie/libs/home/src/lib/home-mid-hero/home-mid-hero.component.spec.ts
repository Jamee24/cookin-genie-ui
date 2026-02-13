import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HomeMidHeroComponent } from './home-mid-hero.component';

describe('HomeMidHeroComponent', () => {
  let component: HomeMidHeroComponent;
  let fixture: ComponentFixture<HomeMidHeroComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [HomeMidHeroComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(HomeMidHeroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
