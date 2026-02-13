// import { BsModalRef, BsModalService, ModalOptions } from 'ngx-bootstrap/modal';
import {
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output,
  TemplateRef,
  ViewChild,
} from '@angular/core';
import {
  ApplicationStateService,
  ChatService,
  OrderStatusType,
  SignalHubService,
  TokenService,
} from '@cookingenie/utility';
import { Subject, takeUntil } from 'rxjs';
import { ActivatedRoute } from '@angular/router';
import * as fileSaver from 'file-saver';
// import { cloneDeep } from 'lodash-es';

@Component({
  selector: 'cg-chat-history',
  templateUrl: './chat-history.component.html',
  styleUrls: ['./chat-history.component.scss'],
})
export class ChatHistoryComponent implements OnInit, OnDestroy {
  @ViewChild('chatContainer') chatContainer!: ElementRef;
  // @Input() showAnimation;
  @Input() orderChatDetail: any;
  // @Input() chatMessages: any;
  @Output() emitHasActiveChat = new EventEmitter<any>();
  // modalRef: BsModalRef;
  ext!: string;
  private ngUnsubscribe$ = new Subject();
  public getChatHistoryData = null;
  public sessionChatId = null;
  public orderId = null;
  public chatMessages: any = null;
  public mediafile = true;
  fileExtension: any = [
    '.pdf',
    '.xlsx',
    '.xls',
    '.doc',
    '.docx',
    '.txt',
    '.html',
  ];
  imageExtension: any = ['.jpg', '.jpeg', '.png'];
  public model = {
    chatSessionId: null,
    orderStatus: null,
    orderId: null,
    page: null,
    perPage: null,
  };
  public quickViewModel: any = null;
  public OrderStatusTypeIds = OrderStatusType;
  public hasMobileView = false;

  constructor(
    // private modalService: BsModalService,
    // public bsModalRef: BsModalRef,
    private chatService: ChatService,
    private activatedRoute: ActivatedRoute,
    private _hubServices: SignalHubService,
    private tokenService: TokenService,
    private applicationStateService: ApplicationStateService
  ) {
    this.activatedRoute.queryParams
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        if (res) {
          this.model.chatSessionId = res['csId'];
          this.model.orderStatus = res['sId'];
          this.model.orderId = res['oId'];
          if (
            this.model.chatSessionId &&
            this.model.orderStatus &&
            this.model.orderId
          ) {
            this.getChathistoryList();
          }
        }
      });
  }

  ngOnInit() {
    this.hasMobileView = this.applicationStateService.getIsMobile();

    this._hubServices
      .getResponse()
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        if (res) {
          this.getChathistoryList();
        }
      });
  }
  get getuserImage() {
    return this.tokenService.GetUserAvatar() || null;
  }
  getChathistoryList(flag?: boolean): void {
    this.chatService
      .getChathistory(this.model)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        if (result) {
          // this.getChatHistoryData = cloneDeep(result);
          this.chatService.setMarkChatRead(true);
          this.emitHasActiveChat.emit(result.data.isActiveChat);
          const response = result.data;

          const reverseChatList = result.data.chatList.reverse();
          response.chatList = reverseChatList;
          this.chatMessages = response;
          setTimeout(() => {
            this.scrollToBottom();
            if (flag) {
              this.chatService.setLastEmittedMessage(this.getChatHistoryData);
            }
          }, 500);
        }
      });
  }
  checkHasFileType(item: any): boolean {
    this.ext = item.extension.split('.')[1];
    const findFileExt = this.fileExtension.find(
      (x: any) => x.split('.')[1] == this.ext.toLowerCase()
    );
    return findFileExt ? true : false;
  }
  scrollToBottom(): void {
    try {
      this.chatContainer.nativeElement.scrollTop =
        this.chatContainer.nativeElement.scrollHeight;
    } catch (err) {
      // empty
    }
  }

  onScrollChatContainer(): void {
    if (this.chatContainer.nativeElement.scrollTop == 0) {
      // empty
    }
  }
  // openQuickViewModal(template: TemplateRef<any>, item: any) {
  //   this.quickViewModel = item;
  //   const initialState: ModalOptions = {
  //     animated: true,
  //     backdrop: true,
  //     ignoreBackdropClick: true,
  //     keyboard: false,
  //     class: 'modal-dialog-560 modal-dialog-centered my-image-modal',
  //   };
  //   this.modalRef = this.modalService.show(template, initialState);
  // }

  downloadMediaQuickView(item: any) {
    const fileNameSplit = item.fileName.split('.');
    const ext = fileNameSplit[fileNameSplit.length - 1];
    const mediamodel = {
      mediaType: 'ChatMedia',
      fileId: item.fileId,
      extension: '.' + ext,
    };
    this.chatService
      .downloadMedia(mediamodel)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        if (result) {
          this.downloadFile(result, item);
        }
      });
  }
  downloadFile(result: any, filename: any): void {
    const fileNameSplit = filename.fileName.split('.');
    const extension = fileNameSplit[fileNameSplit.length - 1];
    let mimeType = '';
    if (extension == 'jpeg' || extension == 'jpg') {
      mimeType = 'image/jpeg';
    } else if (extension == 'png') {
      mimeType = 'image/png';
    } else if (extension == 'pdf') {
      mimeType = 'application/pdf';
    } else if (extension == 'txt') {
      mimeType = 'text/plain';
    } else if (extension == 'xls') {
      mimeType = 'application/vnd.ms-excel';
    } else if (extension == 'xlsx') {
      mimeType =
        'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet';
    } else if (extension == 'doc') {
      mimeType = 'application/msword';
    } else {
      mimeType =
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
    }
    const file = new File([result], filename.displayName+filename.extension, { type: mimeType });
    fileSaver.saveAs(file);
  }
  ngOnDestroy(): void {
    // this.modalRef?.hide();
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }
}
