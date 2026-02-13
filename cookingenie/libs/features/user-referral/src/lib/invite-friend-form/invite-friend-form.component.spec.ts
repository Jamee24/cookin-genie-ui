import { ComponentFixture, TestBed } from '@angular/core/testing';
import { InviteFriendFormComponent } from './invite-friend-form.component';

describe('InviteFriendFormComponent', () => {
  let component: InviteFriendFormComponent;
  let fixture: ComponentFixture<InviteFriendFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [InviteFriendFormComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(InviteFriendFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
