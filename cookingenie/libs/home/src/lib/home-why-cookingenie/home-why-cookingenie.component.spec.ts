import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HomeWhyCookingenieComponent } from './home-why-cookingenie.component';

describe('HomeWhyCookingenieComponent', () => {
  let component: HomeWhyCookingenieComponent;
  let fixture: ComponentFixture<HomeWhyCookingenieComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [HomeWhyCookingenieComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(HomeWhyCookingenieComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
