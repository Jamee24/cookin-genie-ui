import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GiftHeroComponent } from './gift-hero.component';

describe('GiftHeroComponent', () => {
  let component: GiftHeroComponent;
  let fixture: ComponentFixture<GiftHeroComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GiftHeroComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(GiftHeroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
