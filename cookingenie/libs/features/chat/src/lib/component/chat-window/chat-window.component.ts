/* eslint-disable @typescript-eslint/no-explicit-any */
import { Component, ElementRef, Inject, Input, OnChanges, OnDestroy, SimpleChanges, ViewChild } from '@angular/core';
import { ChatHistoryComponent } from '../chat-history/chat-history.component';
import { Subject, takeUntil } from 'rxjs';
import { ToastrService } from '@cookingenie/toastr';
import { ChatService, MediaService, SignalHubService, SlideUpAnimation } from '@cookingenie/utility';
import { ActivatedRoute } from '@angular/router';
import { NgForm } from '@angular/forms';
import { IMessagePayload } from '../../message.interface';
import { DOCUMENT } from '@angular/common';
@Component({
  selector: 'cg-chat-window',
  templateUrl: './chat-window.component.html',
  styleUrls: ['./chat-window.component.scss'],
  animations: [SlideUpAnimation]
})
export class ChatWindowComponent implements OnChanges, OnDestroy {
  @ViewChild('chatHistoryComponent')
  chatHistoryComponent!: ChatHistoryComponent;
  @ViewChild('chatTextBox') chatTextBox!: ElementRef;
  @Input() chatDetail: any;
  @Input() hasSearchData = true;
  public listDataModel = null;
  public showAddmediaPopup = false;
  MinImageWidth = 800;
  private ngUnsubscribe$ = new Subject();
  public isMobile = false;
  hasChatDisabled = false;
  public messageBody = '';
  imagePath: any = './assets/images/default/profile.png';
  public model = {
    chatSessionId: null,
    orderStatus: null,
    orderId: null,
  };
  public chatHistoryData: any = null;
  fileExtension: any = ['.pdf', '.xlsx', '.xls', '.doc', '.docx', '.txt'];
  imageExtension: any = ['.jpg', '.jpeg', '.png'];
  public messagePayload = {} as IMessagePayload;
  public isUploading = false;

  constructor(
    private chatService: ChatService,
    private alertService: ToastrService,
    private mediaService: MediaService,
    private activatedRoute: ActivatedRoute,
    private signalHubService: SignalHubService,
    @Inject(DOCUMENT) private document: Document,
  ) {
    this.activatedRoute.queryParams
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        if (res) {
          this.model.chatSessionId = res['csId'];
          this.model.orderStatus = res['sId'];
          this.model.orderId = res['oId'];
          this.messagePayload.chatSessionId = this.model.chatSessionId;
        }
      });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes) {
      this.messageBody = '';
    }
  }

  onShiftEnter(event: any) {
    event.preventDefault(); // prevent default behavior of inserting a new line
    const startPos = event.target.selectionStart;
    const endPos = event.target.selectionEnd;
    const value = this.messageBody;
    this.messageBody =
      value.substring(0, startPos) +
      '\n' +
      value.substring(endPos, value.length);
    // update the selection position to account for the added new line
    event.target.selectionStart = event.target.selectionEnd = startPos + 1;
  }
  onEnter(event: any, form: NgForm) {
    event.preventDefault(); // prevent default behavior of inserting a new line
    if (this.messageBody || this.messagePayload.file) {
      this.onSendMessage(form);
    }
  }
  onSendMessage(form: NgForm) {
    this.messagePayload.body = this.messageBody;
    this.sendMessageApiCall(this.messagePayload);
    form.form.reset();
  }
  sendMessageApiCall(model: any): void {
    this.chatService
      .sendMessage(model)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        if (result) {
          this.messagePayload.file = null;
          this.messagePayload.body = '';
          this.messageBody = '';
          this.chatHistoryComponent.getChathistoryList(true);
          this.signalHubService.setRefreshList(result.data);
        }
      });
  }

  onSendMessageenter(e: any) {
    if (e.keyCode === 13) {
      this.onSendMessage(e);
    }
  }
  openAddMediaPopup(): void {
    this.showAddmediaPopup = !this.showAddmediaPopup;
    if (this.isMobile) {
      this.document.body.classList.add('overflow-hidden');
    }
  }
  closeMediaPopup(): void {
    if (this.showAddmediaPopup) {
      this.showAddmediaPopup = false;
    }
  }

  checkChatActive(data: any) {
    this.hasChatDisabled = !data;
  }
  calculateFilesize: any;
  fileModelChange(event: any, ext?: any): void {
    const reader = new FileReader();
    if (event.target.files && event.target.files.length > 0) {
      this.isUploading = true;
      const file = event.target.files[0];
      const img = new Image();
      img.src = window.URL.createObjectURL(file);
      reader.readAsDataURL(file);
      reader.onload = (e: any) => {
        setTimeout(() => {
          const width = img.naturalWidth;
          const height = img.naturalHeight;

          window.URL.revokeObjectURL(img.src);
          const filesAmount = event.target.files.length;
          for (let i = 0; i < filesAmount; i++) {
            const reader = new FileReader();
            reader.readAsDataURL(event.target.files[0]);
            reader.onload = (_event) => {
              this.imagePath = reader.result;
            };
            for (let i = 0; i < event.target.files.length; i++) {
              const fSize = event.target.files[i].size;
              this.calculateFilesize = Math.round(fSize / 1024);
            }
            if (this.calculateFilesize <= 20481) {
              for (let i = 0; i < filesAmount; i++) {
                this.uploadMedia(event.target.files[i], ext);
              }
            } else {
              this.isUploading = false;
              this.alertService.error(
                'Image is too large. Allowed maximum size is 20mb'
              );
            }
          }
          this.showAddmediaPopup = false;
        }, 500);
      };
    }
  }

  uploadMedia(event: any, ext?: any): void {
    this.mediaService
      .uploadImages(event)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe({
        next: (result) => {
          if (result) {
            if (ext == 'image') {
              const imageinarray = this.imageExtension.find(
                (x: any) => x == result.data.extension
              );
              if (imageinarray === result.data.extension) {
                this.messagePayload.file = result.data;
              } else {
                this.alertService.error('File format not supported.');
              }
            } else {
              const fileinarray = this.fileExtension.find(
                (x: any) => x == result.data.extension
              );
              if (fileinarray === result.data.extension) {
                this.messagePayload.file = result.data;
              } else {
                this.alertService.error('File format not supported.');
              }
            }
            this.isUploading = false;
          } else {
            this.isUploading = false;
          }
        }, error: () => {
          this.alertService.error('Something went wrong!');
          this.isUploading = false;
        }
      });
  }

  clearUploadedFile(): void {
    this.messagePayload.file = null;
  }

  keyDownSpace(event: any): void {
    if (event.target.selectionStart === 0 && event.code === 'Space') {
      event.preventDefault();
    }
  }

  onChatInputChanges(): void {
    if (this.chatTextBox) {
      this.chatTextBox.nativeElement.style.height = 'auto';
      this.chatTextBox.nativeElement.style.height = this.chatTextBox.nativeElement.scrollHeight > 90 ? '90px' : `${this.chatTextBox.nativeElement.scrollHeight}px`;
    }
  }

  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }
}
