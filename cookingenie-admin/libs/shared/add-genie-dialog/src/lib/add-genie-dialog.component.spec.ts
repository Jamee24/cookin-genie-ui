import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AddGenieDialogComponent } from './add-genie-dialog.component';

describe('AddGenieDialogComponent', () => {
  let component: AddGenieDialogComponent;
  let fixture: ComponentFixture<AddGenieDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddGenieDialogComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AddGenieDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
