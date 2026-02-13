/* eslint-disable @typescript-eslint/no-explicit-any */
import { ChatListPayload, ChatService, SignalHubService } from '@cookingenie/utility';
import {
  Component,
  ElementRef,
  EventEmitter,
  NgZone,
  OnChanges,
  OnDestroy,
  OnInit,
  Output,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import { EMPTY_GUID, OrderStatusType } from '@cookingenie/utility';
import { ActivatedRoute, Router } from '@angular/router';
import {
  Subject,
  Subscription,
  debounceTime,
  distinctUntilChanged,
  interval,
  takeUntil,
} from 'rxjs';

@Component({
  selector: 'cg-chat-list',
  templateUrl: './chat-list.component.html',
  styleUrls: ['./chat-list.component.scss'],
})
export class ChatListComponent implements OnInit, OnDestroy {
  @ViewChild('searchInput') searchInput!: ElementRef;
  @Output() emitChatData = new EventEmitter();
  @Output() hasChatData = new EventEmitter<boolean>();
  @Output() hasNoSearchData = new EventEmitter<boolean>();
  activeItem = EMPTY_GUID;
  searchbar = false;
  isCollapse = false;
  activeIndex: any = -1;
  public chatList: any = [];
  public message!: string;
  public genieIdsList = {
    genieId: '',
  };
  public userIds: any;
  public totalChat = 0;
  public chatListExistFlag = true;
  private paramChatSessionId: any = null;
  private paramOrderId: any = null;
  private paramStatusId: any = null;
  public model: ChatListPayload = {
    searchString: '',
    orderStatusId: 0,
    userId: null,
  };
  public searchValue = '';
  public OrderStatusTypeIds = OrderStatusType;
  public searchGenieChat = new Subject<any>();
  public userImage = './assets/images/default/profile.png';
  private ngUnsubscribe$ = new Subject();
  private ngSubscription!: Subscription;

  constructor(
    private chatService: ChatService,
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private _hubServices: SignalHubService,
    private ngZone: NgZone
  ) {
    this.activatedRoute.queryParams
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        if (res) {
          this.paramOrderId = res['oId'];
          this.paramStatusId = res['sId'];
          this.paramChatSessionId = res['csId'];
          if (this.chatList) {
            let currentChatObj = null;
            let currentUserObj = null;
            if (this.paramStatusId) {
              currentChatObj = this.chatList.find(
                (x: any) => x.orderStatusId == this.paramStatusId
              );
              const findIndex = this.chatList.findIndex(
                (x: any) => x.orderStatusId == this.paramStatusId
              );
              if (currentChatObj) {
                this.closeAll();
                currentUserObj = currentChatObj.chatListForUser.find(
                  (x: any) => x.chatSessionId == this.paramChatSessionId
                );
                this.openChat(currentUserObj, false);
                this.chatList[findIndex].isOpen = true;
              }
            }
          }
        }
      });
    this.searchGenieChat
      .pipe(debounceTime(500), distinctUntilChanged())
      .subscribe((value) => {
        if (this.model.searchString != value.trim()) {
          this.searchchat(value.trim());
        }

      });
  }

  ngOnInit(): void {
    this.getCustomerChatList(true);
    this._hubServices.getResponse()
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        if (res) {
          this.getCustomerChatList();
        }
      });
    this._hubServices.getRefreshList()
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        if (res) {
          this.getCustomerChatList();
        }
      });

    this.chatService
      .getLastEmittedMessage()
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        if (res && this.chatList?.length > 0) {
          const recenteMessage = {
            body: res.chatList[0].message,
            fileId: res.chatList[0].fileId,
            filePath: res.chatList[0].filePath,
            fileName: res.chatList[0].fileName,
            displayName: res.chatList[0].displayName,
            extension: res.chatList[0].extension,
            fileSize: res.chatList[0].fileSize,
            actualSize: res.chatList[0].actualSize,
            fileTypeId: res.chatList[0].fileTypeId,
            senderId: res.chatList[0].senderId,
            messageCreatedOn: res.chatList[0].messageSendTime,
          };
          const index = this.chatList[0].chatListForUser.findIndex(
            (x: any) => x.chatSessionId == res.chatSessionId
          );
          if (index > 0) {
            const el = this.chatList[0].chatListForUser[index];
            const element = this.chatList[0].chatListForUser.splice(
              index,
              1
            )[0];
            this.chatList[0].chatListForUser.splice(0, 0, element);
            this.chatList[0].chatListForUser[0] = el;
          }
          setTimeout(() => {
            this.chatList[0].chatListForUser[0].orderByDate =
              recenteMessage.messageCreatedOn;
            this.chatList[0].chatListForUser[0].recentMessage = recenteMessage;
          }, 100);
        }
      });

    // this.chatService.getCustomerChatList(this.model)
    // .pipe(takeUntil(this.ngUnsubscribe$))
    // .subscribe((res: any) => {
    //   this.chatList = res.data;
    //   this.chatList = res.data.map((chatItem: any) => {
    //     chatItem.isChatSectionOpen = false;
    //     return chatItem;
    //   });
    //   this.openChat(this.chatList, true);
    // });
  }

  searchByString(value: string): void {
    this.searchGenieChat.next(value);
  }

  searchchat(value: string) {
    this.model.searchString = value;
    this.getCustomerChatList();
  }

  getCustomerChatList(flag?: boolean): void {
    this.chatService
      .getCustomerChatList(this.model)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        if (result && result.data?.length > 0) {
          this.hasChatData.emit(true);
          this.chatList = result.data;
          /*          this.chatList = this.chatList.filter(item => item.orderStatusId != 24);*/
          this.chatList.forEach((x: any, index: number) => {
            x.isOpen = index == 0 ? true : false;
          });
          this.totalChat = result.data.reduce(
            (total: any, item: any) => item.chatListForUser.length + total,
            0
          );
          const userIdsList: any = [];
          this.chatList.forEach((x: any) => {
            if (x.orderStatusId == 22) {
              x.chatListForUser.forEach((k: any) => userIdsList.push(k.userId));
            }
          });
          this.userIds = userIdsList.filter(
            (n: any, i: any) => userIdsList.indexOf(n) === i
          );
          this.getGenieActivityStatus();
          this.ngSubscription = interval(420000).subscribe((x: any) => {
            this.getGenieActivityStatus();
          });

          let currentChatObj: any = null;
          let currentUserObj: any = null;
          if (this.paramStatusId) {
            this.closeAll();
            if (this.paramStatusId == 25) {
              this.paramStatusId = 24;
            }
            currentChatObj = result.data.find(
              (x: any) => x.orderStatusId == this.paramStatusId
            );
            const findIndex = result.data.findIndex(
              (x: any) => x.orderStatusId == this.paramStatusId
            );
            if (currentChatObj) {
              currentUserObj = currentChatObj.chatListForUser.find(
                (x: any) => x.chatSessionId == this.paramChatSessionId
              );
              if (currentChatObj != undefined) {
                this.openChat(currentUserObj, false);
                this.chatList[findIndex].isOpen = true;
              }
            }
          }
          const upcomingExists = this.chatList.find(
            (x: any) => x.orderStatusId == 22
          );
          if (upcomingExists == undefined) {
            const upcomingModel = {
              orderStatusId: 22,
              chatListForUser: [],
            };
            this.chatList.push(upcomingModel);
          }
          const completedExists = this.chatList.find(
            (x: any) => x.orderStatusId == 24
          );
          if (completedExists == undefined) {
            const cancelledModel = {
              orderStatusId: 24,
              chatListForUser: [],
            };
            this.chatList.push(cancelledModel);
          }
          if (this.chatList && flag) {
            this.closeAll();
            let currentChatObj = null;
            let currentUserObj = null;
            if (this.paramStatusId) {
              currentChatObj = this.chatList.find((x: any) => x.orderStatusId == this.paramStatusId);
              const findIndex = this.chatList.findIndex((x: any) => x.orderStatusId == this.paramStatusId);
              if (currentChatObj) {
                currentUserObj = currentChatObj.chatListForUser.find((x: any) => x.chatSessionId == this.paramChatSessionId);
                this.openChat(currentUserObj, false);
                this.chatList[findIndex].isOpen = true;
              }
            }
          }
        } else {
          if (this.model.searchString == '') {
            this.hasChatData.emit(false);
            this.chatList = [];
            this.totalChat = 0;
            const upcomingModel = {
              orderStatusId: 22,
              chatListForUser: [],
            };
            const cancelledModel = {
              orderStatusId: 24,
              chatListForUser: [],
            };
            this.chatList.push(upcomingModel);
            this.chatList.push(cancelledModel);
          }
          else {
            this.hasNoSearchData.emit(true);
            this.chatList = [];
            this.totalChat = 0;
          }

        }
      });
  }

  closeAll(): void {
    this.chatList.forEach((x: any) => {
      x.isOpen = false;
    });
  }

  getGenieActivityStatus(): any {
    this.chatService
      .getGenieActivityStatus(this.userIds)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        if (result && result.data) {
          result.data.forEach((element: any) =>
            this.chatList.forEach((x: any) =>
              x.chatListForUser.forEach((k: any) => {
                if (k.userId == element.userId) {
                  k.isActive = element.activityStatus;
                }
              })
            )
          );
        }
      });
  }

  toggleChatSection(chatItem: any) {
    if (chatItem.isOpen) {
      chatItem.isOpen = false;
    } else {
      this.chatList.forEach((chatSection: any) => {
        chatSection.isOpen = false;
      });
      chatItem.isOpen = true;
    }
  }

  showsearchbar() {
    this.searchbar = !this.searchbar;
    setTimeout(() => {
      if (this.searchInput) {
        this.searchInput.nativeElement.focus();
      }
    }, 100);
  }

  openChat(data: any, flag?: boolean) {
    this.activeItem = data.chatSessionId;
    this.emitChatData.emit(data);
    if (flag) {
      this.ngZone.run(() => {
        this.router.navigate(['/chat'], {
          queryParams: {
            oId: data.orderId,
            csId: data.chatSessionId,
            sId: data.orderStatusId,
          },
        });
      });
    }
  }
  scrollFix(event: any, item: any, index: number): void {
    item.open = event;
    this.isCollapse = event;
    this.activeIndex = index;
    if (this.isCollapse == false) {
      this.activeIndex = -1;
    }
  }
  resetSearchList(): void {
    this.searchbar = false;
    this.model.searchString = '';
    this.getCustomerChatList();
  }
  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
    this.ngSubscription?.unsubscribe();
  }
}
