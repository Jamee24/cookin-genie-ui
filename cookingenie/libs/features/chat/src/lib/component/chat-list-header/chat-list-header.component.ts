import { AfterViewInit, Component, EventEmitter, NgZone, OnDestroy, OnInit, Output } from '@angular/core';
import { Subject, takeUntil } from 'rxjs';
import { Router } from '@angular/router';
import { ChatService, OrderStatusType, SignalHubService, TokenService } from '@cookingenie/utility';
@Component({
  selector: 'cg-chat-list-header',
  templateUrl: './chat-list-header.component.html',
  styleUrls: ['./chat-list-header.component.scss'],
})
export class ChatListHeaderComponent implements OnInit, AfterViewInit, OnDestroy {
  @Output() emitHasData = new EventEmitter<boolean>(false);
  @Output() emitChatCount = new EventEmitter<any>();
  public chatList = [];
  public message!: string;
  public genieIdsList = {
    genieId: ''
  }
  public userIds: any;
  public hasDataLoading = true;
  private ngUnsubscribe$ = new Subject();
  public totalunreadchatcount = 0;
  public OrderStatusTypeIds = OrderStatusType;

  constructor(
    private chatService: ChatService,
    private router: Router,
    private ngZone: NgZone,
    private _hubServices: SignalHubService,
    private tokenService: TokenService
  ) {

  }
  ngOnInit() {
    this._hubServices.getResponse()
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe(res => {
        this.getCustomerRecentChatList();
      });

    this.chatService.getMarkChatRead()
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe(res => {
        if (res) {
          this.getCustomerRecentChatList();
        }
      })
  }
  ngAfterViewInit(): void {
    ///setTimeout(() => {
      if (this.tokenService.getLoggedInExists()) {
        this._hubServices.setupSignalR();
        this.getCustomerRecentChatList();
      }
    //}, 1000);
  }
  handlerOnChatVisible(event: any): void {
    this.getCustomerRecentChatList();
  }
  getCustomerRecentChatList(): void {
    this.chatService.getCustomerRecentChatList()
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe(result => {
        if (result) {
          this.chatList = result.data.chatListForUser;
          const userIdsList: any[] = [];
          this.chatList.forEach((k: any) => userIdsList.push(k.userId));
          this.userIds = userIdsList.filter((n, i) => userIdsList.indexOf(n) === i);
          this.getGenieActivityStatus();
          this.emitHasData.emit(true);
          this.totalunreadchatcount = result.data.unreadMessageGroupByOrder;
          this.emitChatCount.emit(this.totalunreadchatcount);
          this.hasDataLoading = false;
        } else {
          this.hasDataLoading = false;
        }
      });
  }

  getGenieActivityStatus(): void {
    this.chatService.getGenieActivityStatus(this.userIds)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe(result => {
        if (result) {
          result.data.forEach((element: any) =>
            this.chatList.forEach((x: any) => {
              if (x.userId == element.userId) {
                x.isActive = element.activityStatus
              }
            }));
        }
      });
  }
  openChat(data: any) {
    this.ngZone.run(() => {
      this.router.navigate(['/chat'], { queryParams: { oId: data.orderId, csId: data.chatSessionId, sId: data.orderStatusId } });
    });
    // this.totalunreadchatcount = 0;
  }
  gotoChats(): void {
    if (!this.router.url.includes('/chat')) {
      this.router.navigate(['/chat']);
    }
  }
  ngOnDestroy(): void {
    this.chatService.setChatInfo(null);
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }
}
