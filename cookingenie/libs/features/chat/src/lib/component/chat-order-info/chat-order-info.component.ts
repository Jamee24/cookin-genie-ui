import { Component, Input, OnDestroy, OnInit, SimpleChanges } from '@angular/core';
import { Subject, takeUntil } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';
import { ApplicationStateService, ChatService } from '@cookingenie/utility';
@Component({
  selector: 'cg-chat-order-info',
  templateUrl: './chat-order-info.component.html',
  styleUrls: ['./chat-order-info.component.scss'],
})
export class ChatOrderInfoComponent implements OnInit, OnDestroy {
  @Input() orderChatDetail: any;
  // public orderChatDetail: any = null;
  public genieData: any = null;
  public orderData: any = null;
  private ngUnsubscribe$ = new Subject();
  public genieStatus: any;
  public hasMobileView = false;

  constructor(
    private chatService: ChatService,
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private applicationStateService: ApplicationStateService
  ) {}

  ngOnInit(): void {
    this.hasMobileView = this.applicationStateService.getIsMobile();
    // this.chatService.getChatInfo().subscribe(res => {
    //   if (res) {
    //     this.orderChatDetail = res;
    //     this.genieProfile();
    //     this.orderDetail();
    //   }
    // });
    this.activatedRoute.queryParams
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        if (res) {
          const orderId = res['oId'];
          if (orderId) {
            this.orderDetail(orderId);
            this.genieProfile();
          }
        }
      });
  }

  /*
  ngOnChanges(changes: SimpleChanges): void {
    if (changes) {
      if (this.orderChatDetail) {
        // this.genieProfile();
      }
    }
  }
  */

  genieProfile(): void {
    this.chatService
      .genieProfileForChat(this.orderChatDetail.userId)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        if (res && res.data) {
          this.genieData = res.data;
          this.genieData.genieName = this.orderChatDetail.userName;
          this.getGenieActivityStatus();
        }
      });
  }
  getGenieActivityStatus(): void {
    const genieId = [this.genieData.genieId];
    this.chatService
      .getGenieActivityStatus(genieId)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        if (result && result.data) {
          for (let i = 0; i <= result.data.length - 1; i++) {
            this.genieStatus = result.data[i].activityStatus;
          }
        }
      });
  }
  orderDetail(orderId?: any): void {
    this.chatService
      .orderDetail(orderId)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        if (res && res.data) {
          this.orderData = res.data;
        }
      });
  }

  onViewOrder(orderId: any) {
    this.router.navigate(['/user/orders', orderId]);
  }
  openChatlist() {
    this.chatService.showchatlist.next(true);
    this.router.navigate(['/chat']);
  }

  // updateTimeFormat(text: any) {
  //   return moment(text, 'h:mmA').format('h:mm A')
  // }
  ngOnDestroy(): void {
    // this.chatService.setChatInfo(null);
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }
}
