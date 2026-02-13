import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewChatModalComponent } from './view-chat-modal.component';

describe('ViewChatModalComponent', () => {
  let component: ViewChatModalComponent;
  let fixture: ComponentFixture<ViewChatModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ViewChatModalComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ViewChatModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
