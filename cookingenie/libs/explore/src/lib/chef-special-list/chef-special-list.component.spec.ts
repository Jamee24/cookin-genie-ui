import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ChefSpecialListComponent } from './chef-special-list.component';

describe('ChefSpecialListComponent', () => {
  let component: ChefSpecialListComponent;
  let fixture: ComponentFixture<ChefSpecialListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ChefSpecialListComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ChefSpecialListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
