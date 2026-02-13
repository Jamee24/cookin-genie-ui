import {
  Component,
  OnInit,
  Output,
  EventEmitter,
  AfterViewInit,
  ElementRef,
  ViewChild,
  Input,
  TemplateRef,
} from '@angular/core';
import { takeUntil, Subject } from 'rxjs';
import { ManageOrderService, FadeInAnimation, ChatService, IOrders } from '@cookingenie/utility';
import * as moment from 'moment';
import { BsModalRef, BsModalService, ModalOptions } from 'ngx-bootstrap/modal';
import { cloneDeep } from 'lodash-es';
import * as fileSaver from 'file-saver';

@Component({
  selector: 'app-view-chat-modal',
  templateUrl: './view-chat-modal.component.html',
  styleUrls: ['./view-chat-modal.component.scss'],
  animations: [FadeInAnimation],
})
export class ViewChatModalComponent implements OnInit, AfterViewInit {
  @ViewChild('chatContainer') chatContainer!: ElementRef;
  @Output() emitCloseComponent = new EventEmitter();
  @Input() order= {} as IOrders;
  @Input() chatSessionId: any;

  private ngUnsubscribe$ = new Subject();
  public orderData: any = null;
  public getChatHistoryData = null;
  public chatMessages: any = null;
  ext = '';
  modalRef!: BsModalRef;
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
  public quickViewModel: any = null;

  constructor(
    private manageOrderService: ManageOrderService,
    private chatService: ChatService,
    private modalService: BsModalService
  ) {}

  ngOnInit(): void {
    this.orderDetail(this.order.orderInfo.orderId);
    this.getChathistoryList();
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      this.scrollToBottom();
    }, 1000);
  }

  orderDetail(orderId?: any): void {
    this.chatService
      .orderDetail(orderId)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        if (res) {
          this.orderData = res?.data;
        }
      });
  }

  updateTimeFormat(text: any) {
    return moment(text, 'h:mmA').format('h:mm A');
  }

  closeComponent(): void {
    this.emitCloseComponent.emit(true);
  }

  getChathistoryList(flag?: boolean): void {
    const model = {
      chatsessionId: this.order.orderInfo.chatSessionId,
      customerId: this.order.orderCustomerInfo.customerId,
      genieId: this.order.orderGenieInfo.genieId,
    };
    this.chatService
      .getChathistory(model)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        if (result) {
          this.getChatHistoryData = cloneDeep(result?.data);
          let response = result?.data;
          const reverseChatList = result?.data?.chatList.reverse();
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
    let findFileExt = this.fileExtension.find(
      (x) => x.split('.')[1] == this.ext.toLowerCase()
    );
    return findFileExt ? true : false;
  }

  onScrollChatContainer(): void {
    if (this.chatContainer.nativeElement.scrollTop == 0) {
    }
  }
  openQuickViewModal(template: TemplateRef<any>, item: any) {
    this.quickViewModel = item;
    const initialState: ModalOptions = {
      animated: true,
      backdrop: true,
      ignoreBackdropClick: true,
      keyboard: false,
      class: 'modal-dialog-560 modal-dialog-centered my-image-modal',
    };
    this.modalRef = this.modalService.show(template, initialState);
  }

  downloadMediaQuickView(item: any) {
    var fileNameSplit = item.fileName.split('.');
    var ext = fileNameSplit[fileNameSplit.length - 1];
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
          this.downloadFile(result?.data, item);
        }
      });
  }
  downloadFile(result: any, filename: any): void {
    var fileNameSplit = filename.fileName.split('.');
    var extension = fileNameSplit[fileNameSplit.length - 1];
    var mimeType = '';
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
    var file = new File([result], filename.displayName, { type: mimeType });
    fileSaver.saveAs(file);
  }

  scrollToBottom(): void {
    try {
      this.chatContainer.nativeElement.scrollTop =
        this.chatContainer.nativeElement.scrollHeight;
    } catch (err) {}
  }
}
