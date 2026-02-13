import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TipForGenieComponent } from './tip-for-genie.component';

describe('TipForGenieComponent', () => {
  let component: TipForGenieComponent;
  let fixture: ComponentFixture<TipForGenieComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TipForGenieComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TipForGenieComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
