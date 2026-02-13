import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ChatOrderInfoComponent } from './chat-order-info.component';

describe('ChatOrderInfoComponent', () => {
  let component: ChatOrderInfoComponent;
  let fixture: ComponentFixture<ChatOrderInfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChatOrderInfoComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ChatOrderInfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
