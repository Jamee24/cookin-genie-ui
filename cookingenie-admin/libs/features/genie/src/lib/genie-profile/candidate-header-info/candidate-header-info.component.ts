/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  Component,
  OnInit,
  Input,
  ChangeDetectorRef,
  Output,
  EventEmitter,
  ViewChild,
  ViewContainerRef,
  TemplateRef,
} from '@angular/core';

import { ReviewService, GenieService, SlideInOutAnimation } from '@cookingenie/utility';
import { Guid } from 'guid-typescript';
import { Subject, takeUntil } from 'rxjs';
import * as fileSaver from 'file-saver';
import { AddGenieDialogComponent } from '@cookingenie/add-genie-dialog';
import { InactiveProfileModalComponent } from '../../inactive-profile-modal/inactive-profile-modal.component';
import { BsModalRef, BsModalService } from 'ngx-bootstrap/modal';
import { ConfirmationModalComponent } from '@cookingenie/dialog';
import { Router } from '@angular/router';
import { Media } from '@cookingenie/utility';

@Component({
  selector: 'app-candidate-header-info',
  templateUrl: './candidate-header-info.component.html',
  styleUrls: ['./candidate-header-info.component.scss'],
  animations: [SlideInOutAnimation],
})
export class CandidateHeaderInfoComponent implements OnInit {
  @ViewChild('confirmationModalTemplateRef')
  public confirmationModalTemplateRef!: TemplateRef<any>;
  @ViewChild('profileModalContainer', { read: ViewContainerRef })
  private profileModalContainer!: ViewContainerRef;
  @ViewChild('InActiveModalContainer', { read: ViewContainerRef })
  private InActiveModalContainer!: ViewContainerRef;
  @Output() emitGenieData = new EventEmitter();
  @Output() emitconditionalData = new EventEmitter<any>();
  @Output() emitOpenNotifyGenieModal = new EventEmitter<any>();
  @Output() emitConfigurationUpdate = new EventEmitter<any>();
  @Input('InputGenieId') genieId = Guid.EMPTY;
  @Input('InputmanageGenieTabId') GenieTabId: any;
  // @Input() hasActiveGenie: boolean;

  public genieData: any = null;
  public genieIntroVideoData: any = null;
  public hasGenieProfileVisible = false;
  public genieImage: any = './assets/images/user_default.png';
  public genieCoverImageList: any = [];
  public checkgenie: any;
  public checkresult = false;
  public hasEditProfileVisible = false;
  public asideLayoutClassName = '';
  public hasInactiveProfileModalVisible = false;
  public genieManageTab: any = null;
  public isGenieFailed = false;
  public sliceLimit = 200;
  public profileStatus = {
    interviewStatus: null,
    backgroundVerified: null,
  };
  public guidEmtpy = Guid.EMPTY;
  public modalRef: BsModalRef;
  public profileInterviewStatus: any = null;
  public profileBackgroundStatus: any = null;
  public showSkeletonLoader = true;
  private ProfileModalRef: any;
  private InActiveModalRef: any;
  private ngUnsubscribe$ = new Subject();

  constructor(
    private genieService: GenieService,
    private reviewService: ReviewService,
    private cdr: ChangeDetectorRef,
    private modalService: BsModalService,
    private router: Router,
    private fileService: Media
  ) {
    this.genieService.updateCandidateBasicInfoData
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        if (result) {
          this.getGenieProfileDetail();
        }
      });
  }

  ngOnInit() {
    this.getGenieProfileDetail();
    // this.getGenieIntroVideo();
    this.reviewService.ReviewPublishUnPublishBS.pipe(
      takeUntil(this.ngUnsubscribe$)
    ).subscribe((res) => {
      if (res) {
        setTimeout(() => {
          this.getGenieProfileDetail();
          this.reviewService.ReviewPublishUnPublishBS.next(false);
        }, 1000);
      }
    });
  }

  downloadAgreement(item: any) {
    var fileNameSplit = item.agreementPath.split('.');
    var ext = fileNameSplit[fileNameSplit.length - 1];
    const mediamodel = {
      mediaType: 'GenieAgreement',
      // fileId: Guid.EMPTY,
      extension: '.' + ext,
      actualPath: item.agreementPath,
    };
    this.genieService
      .downloadMedia(mediamodel)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        if (result) {
          this.downloadFile(result, item);
        }
      });
  }
  downloadFile(result: any, filename: any): void {
    var fileNameSplit = filename.agreementPath.split('.');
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
    var file = new File([result], 'Agreement', { type: mimeType });
    fileSaver.saveAs(file);
  }

  getGenieProfileDetail(): void {
    this.showSkeletonLoader = true;
    this.genieService
      .GetManageGenieDetail(this.genieId)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        if (res) {
          this.emitGenieData.emit(res?.data);
          this.genieData = res?.data;
          this.genieManageTab = res?.data.manageTab;
          this.isGenieFailed = res?.data.isGenieFailed;
          this.emitconditionalData.emit(res?.data);
          this.checkgenie = this.genieData.genieId;
          this.profileStatus.interviewStatus = this.genieData.interviewStatus;
          this.profileStatus.backgroundVerified =
            this.genieData.onboardingStatus;
          this.cdr.detectChanges();
          this.showSkeletonLoader = false;
          //this.getFilePathUrl(res?.data)
        }
      });
  }
  //getFilePathUrl(genieHeaderInfo) {
  //  var filePath = null;
  //  var model = {
  //    "contentId": genieHeaderInfo?.genieId,
  //    "contentPath": genieHeaderInfo?.filePath
  //  }
  //  var finalModel = {
  //    "collection": [model]
  //  }
  //  this.fileService.getFileUrl(finalModel).pipe(takeUntil(this.ngUnsubscribe$)).subscribe(x => {
  //    filePath = x?.data[0]?.renderViewPath;
  //    genieHeaderInfo.srcFilePath = filePath;
  //  });

  //}
  // getGenieCoverImage() {
  //   this.genieService.GetGenieCoverImage(this.genieId).subscribe(result => {
  //     this.genieCoverImageList = result.collection;
  //   });
  // }

  // getGenieIntroVideo(): void {
  //   this.genieService.getGenieIntroVideo(this.genieId)
  //     .pipe(takeUntil(this.ngUnsubscribe$))
  //     .subscribe(res => {
  //       if (res) {
  //         this.genieIntroVideoData = res;
  //         const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  //         res.map(x => {
  //           const embedLink = this.getYouTubeVideoId(x.link);
  //           x.iframeEmbedLink = this.sanitizer.bypassSecurityTrustResourceUrl('https://www.youtube.com/embed/' + embedLink);
  //         });
  //       }
  //     });
  // }

  getYouTubeVideoId(url) {
    const regExp =
      /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return match && match[2].length === 11 ? match[2] : null;
  }

  // openGenieCoverImage(): void {
  //   this.hasGenieCoverImageVisible = !this.hasGenieCoverImageVisible;
  //   document.body.classList.add('overflow-hidden');
  // }

  //openEditGenieModal(): void {
  //  this.hasGenieProfileVisible = !this.hasGenieProfileVisible;
  //  document.body.classList.add('overflow-hidden');
  //}

  // openAddGenieInfoVideo(): void {
  //   this.hasGenieIntroVideosVisible = !this.hasGenieIntroVideosVisible;
  //   document.body.classList.add('overflow-hidden');
  // }

  //closeAsideComponent(event): void {
  //  if (event.apiCalled) {
  //    setTimeout(() => {
  //      this.getGenieProfileDetail();
  //      this.emitGenieData.emit();
  //    }, 1000);
  //  }
  //  this.hasGenieProfileVisible = event.isClose;
  //  document.body.classList.remove('overflow-hidden');
  //}

  // closeAsideComponentIntroVideo(event): void {
  //   if (event.apiCalled) {
  //     this.getGenieIntroVideo();
  //   }
  //   this.hasGenieIntroVideosVisible = event.isClose;
  //   document.body.classList.remove('overflow-hidden');
  // }

  // closeAsideComponentCoverImage(event): void {
  //   if (event.apiCalled) {
  //     this.getGenieCoverImage();
  //   }
  //   this.hasGenieCoverImageVisible = event.isClose;
  //   document.body.classList.remove('overflow-hidden');
  // }

  openNotifyGenieModal(type: string): void {
    this.emitOpenNotifyGenieModal.emit(type);
  }

  editProfile(statusId, genieId: any): void {
    this.hasEditProfileVisible = !this.hasEditProfileVisible;
    document.body.classList.add('overflow-hidden');
    // if (this.GenieTabId == 3 || this.GenieTabId == 4) {
    //   this.asideLayoutClassName = 'size-lg';
    setTimeout(() => {
      this.openEditProfileModal(statusId, genieId);
    }, 500);
    // } else {
    //   setTimeout(() => {
    //     this.openBasicProfileModal(statusId, genieId);
    //   }, 500);
    // }
  }

  openEditProfileModal(statusId: any, genieId: any): void {
    if (this.profileModalContainer) {
      this.profileModalContainer.clear();
      this.ProfileModalRef = this.profileModalContainer.createComponent(
        AddGenieDialogComponent
      );
      this.ProfileModalRef.instance.genieId = this.genieId;
      this.ProfileModalRef.instance.statusId = statusId;
      this.ProfileModalRef.instance.currentPage = 1;
      this.ProfileModalRef.instance.tabId = this.GenieTabId;
      this.ProfileModalRef.instance.emitCloseEvent
        .pipe(takeUntil(this.ngUnsubscribe$))
        .subscribe((res: any) => {
          if (res) {
            this.closeEditProfileComponent();
          }
        });
      this.ProfileModalRef.instance.emitResponseEvent
        .pipe(takeUntil(this.ngUnsubscribe$))
        .subscribe((res: any) => {
          if (res) {
            this.closeEditProfileComponent();
            this.getGenieProfileDetail();
            this.emitConfigurationUpdate.emit(true);
          }
        });
      this.ProfileModalRef.instance.emitOpenInactiveProfileModal
        .pipe(takeUntil(this.ngUnsubscribe$))
        .subscribe((res: any) => {
          if (res) {
            setTimeout(() => {
              this.openInactiveProfileModal(statusId, genieId);
            }, 300);
          }
        });
    }
  }

  // openBasicProfileModal(statusId, genieId: any): void {
  //   this.profileModalContainer.clear();
  //   this.ProfileModalRef = this.profileModalContainer.createComponent(CandidateBasicProfileComponent);
  //   this.ProfileModalRef.instance.genieId = this.genieId;
  //   this.ProfileModalRef.instance.tabId = this.GenieTabId;
  //   this.ProfileModalRef.instance.statusId = statusId;
  //   this.ProfileModalRef.instance.currentPage = 1;
  //   this.ProfileModalRef.instance.emitCloseEvent
  //     .pipe(takeUntil(this.ngUnsubscribe$))
  //     .subscribe((res: any) => {
  //       if (res) {
  //         this.closeEditProfileComponent();
  //       }
  //     });
  //   this.ProfileModalRef.instance.emitResponseEvent
  //     .pipe(takeUntil(this.ngUnsubscribe$))
  //     .subscribe((res: any) => {
  //       if (res) {
  //         this.closeEditProfileComponent();
  //       }
  //     });
  //   this.ProfileModalRef.instance.emitOpenInactiveProfileModal
  //     .pipe(takeUntil(this.ngUnsubscribe$))
  //     .subscribe((res: any) => {
  //       if (res) {
  //         setTimeout(() => {
  //           this.openInactiveProfileModal(statusId, genieId);
  //         }, 300);
  //       }
  //     });
  // }

  openInactiveProfileModal(statusId, genieId: any): void {
    this.hasInactiveProfileModalVisible = !this.hasInactiveProfileModalVisible;
    setTimeout(() => {
      this.loadInactiveModalComponent(statusId, genieId);
    }, 0);
  }

  loadInactiveModalComponent(statusId, genieId: any): void {
    this.InActiveModalContainer.clear();
    this.InActiveModalRef = this.InActiveModalContainer.createComponent(
      InactiveProfileModalComponent
    );
    this.InActiveModalRef.instance.genieId = this.genieId;
    this.InActiveModalRef.instance.statusId = statusId;
    this.InActiveModalRef.instance.manageTabId = this.GenieTabId;
    this.InActiveModalRef.instance.currentPage = 1;
    this.InActiveModalRef.instance.emitCloseEvent
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res: any) => {
        if (res) {
          this.hasInactiveProfileModalVisible = false;
          this.InActiveModalContainer.clear();
          document.body.classList.remove('overflow-hidden');
        }
      });
    this.InActiveModalRef.instance.emitResponseEvent
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res: any) => {
        if (res) {
          this.hasInactiveProfileModalVisible = false;
          this.InActiveModalContainer.clear();
          document.body.classList.remove('overflow-hidden');
        }
      });
  }

  closeEditProfileComponent(): void {
    this.profileModalContainer.clear();
    this.hasEditProfileVisible = false;
    document.body.classList.remove('overflow-hidden');
    this.asideLayoutClassName = '';
  }

  viewFullStory(): void {
    this.sliceLimit = this.sliceLimit > 200 ? 200 : 10000;
  }

  onChangeInterviewStatus(event: any): void {
    if (event == 1) {
      this.openConfrimationModal('interviewStatus', event);
    }
    if (event == 2) {
      this.openFailConfrimationModal('interviewStatus', event);
    }
  }

  onChangeBackgroundStatus(event: any): void {
    if (event == 1) {
      this.openConfrimationModal('backgroundStatus', event);
    }
    if (event == 2) {
      this.openFailConfrimationModal('backgroundStatus', event);
    }
  }

  openConfrimationModal(type: string, value?: any) {
    let stage =
      type == 'backgroundStatus'
        ? 'background verification process'
        : 'interview process';
    let statusText =
      type == 'backgroundStatus'
        ? `mark <strong>Verified</strong>`
        : `<strong>Pass</strong>`;
    const initialState = {
      animated: true,
      backdrop: true,
      ignoreBackdropClick: true,
      keyboard: false,
      class: 'modal-dialog-centered confirmationModal',
      initialState: {
        data: `<p class="mb-3 fw400 px-5">Are you sure you want to ${statusText} ${this.genieData?.genieUserDetailModel?.fullName} in the ${stage}</p>`,
        imagePath: './assets/images/illustrations/schedule.png',
        value: value,
      },
    };
    this.modalRef = this.modalService.show(
      ConfirmationModalComponent,
      initialState
    );
    this.modalRef.content?.emitResponse
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res: any) => {
        if (res) {
          if (type == 'interviewStatus') {
            this.profileStatus.interviewStatus = 1;
            const model = {
              statusId: 1,
              genieId: this.genieId,
            };
            this.genieService
              .getInterviewResult(model)
              .pipe(takeUntil(this.ngUnsubscribe$))
              .subscribe((res) => {
                if (res) {
                  const model = {
                    apicalled: true,
                  };
                  this.genieService.updateAllowButtonStatusSubject.next(model);
                  this.getGenieProfileDetail();
                }
              });
          }
          if (type == 'backgroundStatus') {
            this.profileStatus.backgroundVerified = 2;
            const model = {
              statusId: 2,
              genieId: this.genieId,
            };
            this.genieService
              .getOnboardingResult(model)
              .pipe(takeUntil(this.ngUnsubscribe$))
              .subscribe((res) => {
                if (res?.data) {
                  const model = {
                    apicalled: true,
                  };
                  this.genieService.updateAllowButtonStatusSubject.next(model);
                }
              });
          }
          this.modalRef?.hide();
        }
      });
    this.modalRef.content?.emitClose
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res: any) => {
        if (res) {
          if (type == 'interviewStatus') {
            this.profileStatus.interviewStatus = null;
            this.profileInterviewStatus = null;
          }
          if (type == 'backgroundStatus') {
            this.profileStatus.backgroundVerified = null;
            this.profileBackgroundStatus = null;
          }
          this.modalRef?.hide();
        }
      });
  }

  openFailConfrimationModal(type: string, value?: any) {
    let stage =
      type == 'backgroundStatus'
        ? 'background verification process'
        : 'interview process';
    let statusText =
      type == 'backgroundStatus'
        ? `mark <strong>Not Verified</strong>`
        : `<strong>Fail</strong>`;
    const initialState = {
      animated: true,
      backdrop: true,
      ignoreBackdropClick: true,
      keyboard: false,
      class: 'modal-dialog-centered confirmationModal',
      initialState: {
        data: `<p class="mb-3 fw400 px-5">Are you sure you want to ${statusText} ${this.genieData?.genieUserDetailModel?.fullName} in the ${stage}</p>`,
        imagePath: './assets/images/illustrations/schedule.png',
        value: value,
      },
    };
    this.modalRef = this.modalService.show(
      ConfirmationModalComponent,
      initialState
    );
    this.modalRef.content?.emitResponse
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res: any) => {
        if (res) {
          if (type == 'interviewStatus') {
            this.profileStatus.interviewStatus = 2;
            const model = {
              statusId: 2,
              genieId: this.genieId,
            };
            this.genieService
              .getInterviewResult(model)
              .pipe(takeUntil(this.ngUnsubscribe$))
              .subscribe((res) => {
                if (res?.data) {
                  //var model = {
                  //  apicalled: true
                  //};
                  //this.genieService.updateAllowButtonStatusSubject.next(model);
                  var denydmodel = {
                    tab: 2,
                    reload: true,
                    currentPage: 1,
                  };
                  this.genieService.updatemanageGenieListSubject.next(
                    denydmodel
                  );
                  this.router.navigate(['/genie/list', 2]);
                }
              });
          }
          if (type == 'backgroundStatus') {
            this.profileStatus.backgroundVerified = 3;
            const model = {
              statusId: 3,
              genieId: this.genieId,
            };
            this.genieService
              .getOnboardingResult(model)
              .pipe(takeUntil(this.ngUnsubscribe$))
              .subscribe((res) => {
                if (res?.data) {
                  //var model = {
                  //  apicalled: true
                  //};
                  //this.genieService.updateAllowButtonStatusSubject.next(model);
                  var denydmodel = {
                    tab: 2,
                    reload: true,
                    currentPage: 1,
                  };
                  this.genieService.updatemanageGenieListSubject.next(
                    denydmodel
                  );
                  this.router.navigate(['/genie/list', 2]);
                }
              });
          }
          this.modalRef?.hide();
        }
      });
    this.modalRef.content?.emitClose
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res: any) => {
        if (res) {
          if (type == 'interviewStatus') {
            this.profileStatus.interviewStatus = null;
            this.profileInterviewStatus = null;
          }
          if (type == 'backgroundStatus') {
            this.profileStatus.backgroundVerified = null;
            this.profileBackgroundStatus = null;
          }
          this.modalRef?.hide();
        }
      });
  }

  openSendToActiveConfirmationModal() {
    const initialState = {
      animated: true,
      backdrop: true,
      ignoreBackdropClick: true,
      keyboard: false,
      class: 'modal-dialog-centered confirmationModal',
      initialState: {
        data: `<p class="mb-3 fw400 px-5">Are you sure you want to send <br/>  ${this.genieData?.genieUserDetailModel?.fullName} to <strong>active</strong>.</p>`,
        imagePath: './assets/images/illustrations/genie.png',
        value: true,
      },
    };
    this.modalRef = this.modalService.show(
      ConfirmationModalComponent,
      initialState
    );
    this.modalRef.content?.emitResponse
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res: any) => {
        if (res) {
          const model = {
            genieId: this.genieId,
            manageTab: this.genieManageTab,
          };
          this.genieService
            .UpdateGenieStatus(model)
            .pipe(takeUntil(this.ngUnsubscribe$))
            .subscribe((result) => {
              if (result?.data) {
                this.router.navigate(['/genie/list', this.genieManageTab]);
              }
            });
          this.modalRef?.hide();
        }
      });
    this.modalRef.content?.emitClose
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res: any) => {
        if (res) {
          this.modalRef?.hide();
        }
      });
  }

  openSendToReviewConfirmationModal() {
    const initialState = {
      animated: true,
      backdrop: true,
      ignoreBackdropClick: true,
      keyboard: false,
      class: 'modal-dialog-centered confirmationModal',
      initialState: {
        data: `<p class="mb-3 fw400 px-5">Are you sure you want to send <br/>  ${this.genieData?.genieUserDetailModel?.fullName} to <strong>review</strong>.</p>`,
        imagePath: './assets/images/illustrations/genie.png',
        value: true,
      },
    };
    this.modalRef = this.modalService.show(
      ConfirmationModalComponent,
      initialState
    );
    this.modalRef.content?.emitResponse
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res: any) => {
        if (res) {
          const model = {
            genieId: this.genieId,
            manageTab: this.genieManageTab,
          };
          this.genieService
            .UpdateGenieStatus(model)
            .pipe(takeUntil(this.ngUnsubscribe$))
            .subscribe((result) => {
              if (result?.data) {
                this.router
                  .navigateByUrl('/', { skipLocationChange: true })
                  .then(() => {
                    this.router.navigate(['/genie/list', this.genieManageTab]);
                  });
                //this.router.navigate(['/genie/profile', this.genieId, this.genieManageTab]);
              }
            });
          this.modalRef?.hide();
          this.modalRef?.hide();
        }
      });
    this.modalRef.content?.emitClose
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res: any) => {
        if (res) {
          this.modalRef?.hide();
        }
      });
  }

  getInitials(name: string): string {
    const names = name.split(' ')
    let initials = names[0].substring(0, 1).toUpperCase();
    if (names.length > 1) {
        initials += names[names.length - 1].substring(0, 1).toUpperCase();
    }
    return initials;
  }

  handleImageError(event: Event, item: any): void {
    item.showInitials = true;
    (event.target as HTMLImageElement).style.display = 'none';
  }

  ngOnDestroy(): void {
    document.body.classList.remove('overflow-hidden');
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }
}
