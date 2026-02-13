import { ApplicationStateService, ChatService, SignalHubService } from '@cookingenie/utility';
import { Component, HostListener, NgZone, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';
@Component({
  selector: 'cg-chat-screen',
  templateUrl: './chat-screen.component.html',
  styleUrls: ['./chat-screen.component.scss'],
})
export class ChatScreenComponent implements OnInit, OnDestroy {
  public hasChatMain = true;
  public hasChatList = true;
  public startconversation = false;
  public chatDetail: any;
  public showUserChangeLoader = false;
  public hasMobileView = false;
  public hasNoSearchData = false;
  public hasChatsAvailabile = true;
  private ngUnsubscribe$ = new Subject();

  constructor(
    private ngZone: NgZone,
    private applicationStateService: ApplicationStateService,
    private chatService: ChatService,
    private activatedRoute: ActivatedRoute,
    private _hubServices: SignalHubService
  ) {
    // this.chatService.getChatInfo().subscribe(res => {
    //   if (res) {
    //     this.startconversation = true;
    //   }
    // })
    this.activatedRoute.queryParams
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        if (res) {
          const chatSessionId = res['csId'];
          const orderStatus = res['sId'];
          const orderId = res['oId'];
        }
      });
  }

  ngOnInit(): void {
    this.hasMobileView = this.applicationStateService.getIsMobile();
    this.ngZone.run(() => {
      this.handleResizedEvents(true);
    });
    this.chatService.showchatlist
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((resp) => {
        this.hasChatList = resp;
        this.hasChatMain = !resp;
      });
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: any): void {
    // this.handleResizedEvents(true);
  }

  // Back Button Pressed
  @HostListener('window:popstate', ['$event'])
  onPopState(event: any) {
    if (
      !this.hasChatList &&
      this.hasChatMain &&
      (this.applicationStateService.getIsMobile() || window.innerWidth < 992)
    ) {
      this.hasChatMain = false;
      this.hasChatList = true;
    }
  }

  handleResizedEvents(flag?: boolean): void {
    if (this.applicationStateService.getIsMobile() || window.innerWidth < 992) {
      this.hasChatMain = false;
      this.hasChatList = true;
    } else {
      this.hasChatMain = true;
      this.hasChatList = true;
    }
  }

  openChatComponent(value: any): void {
    this.hasNoSearchData = false;
    if (this.chatDetail?.chatSessionId == value.chatSessionId) {
      return;
    }
    if (this.startconversation) {
      this.showUserChangeLoader = true;
    }
    this.chatDetail = null;
    setTimeout(() => {
      if (value) {
        this.startconversation = true;
        this.chatDetail = value;
        if (value.totalUnreadChats > 0) {
          value.totalUnreadChats = 0;
        }
      }
      if (
        this.applicationStateService.getIsMobile() ||
        window.innerWidth < 992
      ) {
        this.hasChatMain = true;
        this.hasChatList = false;
      }
      this.showUserChangeLoader = false;
      this._hubServices.setChatObjectData(value);
    }, 500);
  }

  checkHasChatsAvailabile(event: boolean): void {
    this.hasChatsAvailabile = event;
    this.hasNoSearchData = false;
    this.startconversation = this.chatDetail?.chatSessionId ? true : false;
  }

  checkHasNoSearchData(noSearchData: boolean): void {
    if (noSearchData) {        // noSearchData is true when result of search data in chat does not exists
      this.hasChatsAvailabile = true;    // hasChatsAvailabile is true as user have chat list
      this.hasNoSearchData = true;   // hasNoSearchData is true as search data in chat does not exists
      this.startconversation = true;
    }

  }

  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }
}
