import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HomeWonderfulChefsComponent } from './home-wonderful-chefs.component';

describe('HomeWonderfulChefsComponent', () => {
  let component: HomeWonderfulChefsComponent;
  let fixture: ComponentFixture<HomeWonderfulChefsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [HomeWonderfulChefsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(HomeWonderfulChefsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
