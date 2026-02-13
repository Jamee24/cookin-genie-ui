/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnDestroy,
  Output,
  SimpleChanges,
  ViewChild,
  ViewContainerRef,
} from '@angular/core';
import { Router } from '@angular/router';
import { BsModalRef, BsModalService, ModalOptions } from 'ngx-bootstrap/modal';
import { takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';
import * as fileSaver from 'file-saver';
import { Guid } from 'guid-typescript';
import { InactiveProfileModalComponent } from '../inactive-profile-modal/inactive-profile-modal.component';
import { AddGenieDialogComponent } from '@cookingenie/add-genie-dialog';
import { NotifyModalComponent,ConfirmationModalComponent } from '@cookingenie/dialog';
import { ToastrService } from 'ngx-toastr';
import Swal from 'sweetalert2';
import { Media, GenieService, SlideInOutAnimation } from '@cookingenie/utility';

@Component({
  selector: 'app-table-listing',
  templateUrl: './table-listing.component.html',
  styleUrls: ['./table-listing.component.scss'],
  animations: [SlideInOutAnimation],
})
export class TableListingComponent implements OnDestroy, OnChanges {
  @ViewChild('profileModalContainer', { read: ViewContainerRef }) private profileModalContainer!: ViewContainerRef;
  @ViewChild('InActiveModalContainer', { read: ViewContainerRef }) private InActiveModalContainer!: ViewContainerRef;
  public hasEditProfileVisible = false;
  @Input() manageTabs: any;
  @Input() headerColumns: any = [];
  @Input() collection: any[] = [];
  @Input() totalRecords = 0;
  @Input() pagingModel: any = null;
  @Input() noGenieImage: boolean | undefined;
  @Input() hasInterviewTab: boolean | undefined;
  @Input() hasScreeningTab: boolean | undefined;
  @Input() hasReviewedTab: boolean | undefined;
  @Input() hasActiveTab: boolean | undefined;
  @Input() hasInActiveTab: boolean | undefined;
  @Input() hasDisQualifiedTab: boolean | undefined;
  public asideLayoutClassName = '';
  @Input() currentPage: any;
  @Input("InputGenieId") genieId = Guid.EMPTY;
  public hasGenieOtherInfoVisible = false;
  public modalRef!: BsModalRef;
  public genieManageTab: any = null;
  public genieModelId = 0;
  public genieModelData: any = null;
  public hasCustomNotificaionVisible = false;
  public hasGenieIntroVideosVisible = false;
  public searchQueryChanged: Subject<string> = new Subject<string>();
  filterModel: any = {
    PerPage: 10,
    Name: '',
    Page: 1,
  };

  @Output() emitPageNumber = new EventEmitter<any>();
  @Output() emitChangePageSize = new EventEmitter<any>();
  @Output() emitGenieData = new EventEmitter();

  public noDataFound = false;
  public bsModalRef?: any = BsModalRef;
  private ngUnsubscribe$ = new Subject<boolean>();
  private ProfileModalRef: any;
  private InActiveModalRef: any;
  public hasInactiveProfileModalVisible = false;
  public genieData: any = null;
  data: any;
  public pagingDisabled: boolean = false;

  constructor(
    private router: Router,
    private bsModalService: BsModalService,
    private genieService: GenieService,
    private fileService: Media,
    private alertService: ToastrService,
    private modalService: BsModalService,
  ) { }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes) {
      this.noDataFound = false;
      if (this.collection != null && this.collection.length == 0) {
        this.noDataFound = true;
      }
    }
  }

  loadPage(page: number): void {
    this.pagingDisabled = true
    this.emitPageNumber.emit(page);
    setTimeout(() => {
      this.pagingDisabled = false
    }, 1000);
  }

  genieProfile(genieId: any): void {
    sessionStorage.setItem('managetab', this.manageTabs);
    // this.router.navigate(['/genie/profile', genieId, this.manageTabs]);
    this.router.navigate(['/genie/profile', genieId]);
  }
  editProfile(statusId: any, genieId: any): void {
    this.hasEditProfileVisible = !this.hasEditProfileVisible;
    document.body.classList.add('overflow-hidden');
    // if (this.manageTabs == 3 || this.manageTabs == 4) {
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
      this.ProfileModalRef.instance.genieId = genieId;
      this.ProfileModalRef.instance.statusId = statusId;
      this.ProfileModalRef.instance.currentPage = this.currentPage;
      this.ProfileModalRef.instance.tabId = this.manageTabs;
      this.ProfileModalRef.instance.emitCloseEvent
        .pipe(takeUntil(this.ngUnsubscribe$))
        .subscribe((res: any) => {
          if (res) {
            this.closeEditProfileComponent(false);
          }
        });
      this.ProfileModalRef.instance.emitResponseEvent
        .pipe(takeUntil(this.ngUnsubscribe$))
        .subscribe((res: any) => {
          if (res) {
            this.closeEditProfileComponent(res);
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

  openInactiveProfileModal(statusId: any, genieId: any): void {
    this.hasInactiveProfileModalVisible = !this.hasInactiveProfileModalVisible;
    setTimeout(() => {
      this.loadInactiveModalComponent(statusId, genieId);
    }, 0);
  }
  loadInactiveModalComponent(statusId: any, genieId: any): void {
    this.InActiveModalContainer.clear();
    this.InActiveModalRef = this.InActiveModalContainer.createComponent(
      InactiveProfileModalComponent
    );
    this.InActiveModalRef.instance.genieId = genieId;
    this.InActiveModalRef.instance.statusId = statusId;
    this.InActiveModalRef.instance.manageTabId = this.manageTabs;
    this.InActiveModalRef.instance.currentPage = this.currentPage;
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

  closeEditProfileComponent(res: any): void {
    if (this.profileModalContainer) {
      this.profileModalContainer.clear();
    }
    this.hasEditProfileVisible = false;
    document.body.classList.remove('overflow-hidden');
    this.asideLayoutClassName = '';
    if (res) {
      const model = {
        tab: this.manageTabs,
        reload: true,
        currentPage: this.currentPage,
        search: '',
      };
      this.genieService.updatemanageGenieListSubject.next(model);
    }
  }

  openNotifyModal(type: string, genieId: any): void {
    const config: ModalOptions = {
      animated: true,
      backdrop: true,
      ignoreBackdropClick: true,
      keyboard: false,
      class: 'notifyModalWrapper modal-dialog-centered',
    };
    this.bsModalRef = this.bsModalService.show(NotifyModalComponent, config);
    this.bsModalRef.content.modalType = type;
    this.bsModalRef.content.currentPage = this.currentPage;
    if (type == 'disqualified') {
      this.bsModalRef.content.modalTitle = 'Write the Reason for Disqualify';
      this.bsModalRef.content.submitButtonText = 'Disqualify';
      this.bsModalRef.content.genieId = genieId;
    } else if (type == 'qualified') {
      this.bsModalRef.content.modalTitle = 'Write the Reason for Qualify';
      this.bsModalRef.content.submitButtonText = 'Qualify';
      this.bsModalRef.content.genieId = genieId;
    } else if (type == 'notify') {
      this.bsModalRef.content.modalTitle = 'Notify Candidate';
      this.bsModalRef.content.submitButtonText = 'Notify';
      this.bsModalRef.content.genieId = genieId;
    } else if (type == 'approve') {
      this.bsModalRef.content.modalTitle = 'Write the Reason for Approve';
      this.bsModalRef.content.submitButtonText = 'Approve';
      this.bsModalRef.content.genieId = genieId;
    } else if (type == 'deny') {
      this.bsModalRef.content.modalTitle = 'Write the Reason for Deny';
      this.bsModalRef.content.submitButtonText = 'Deny';
      this.bsModalRef.content.genieId = genieId;
    }
    this.bsModalRef.content.emitResponse
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res: any) => {
        if (res) {
          this.bsModalRef?.hide();
        }
      });
  }

  downloadAgreement(item: any) {
    const fileNameSplit = item.agreementPath.split('.');
    const ext = fileNameSplit[fileNameSplit.length - 1];
    const mediamodel = {
      mediaType: 'GenieAgreement',
      fileId: Guid.EMPTY,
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

  downloadResume(item: any) {
    window.open(item.resumePath, '_blank');
  }

  downloadFile(result: any, filename: any): void {
    const fileNameSplit = filename.agreementPath.split('.');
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
    const file = new File([result], 'Agreement', { type: mimeType });
    fileSaver.saveAs(file);
  }

  ChangeStatus(genieId: any, status: any) {
    let active = '';
    if (status == true) {
      active = 'offline';
    } else {
      active = 'online';
    }
    Swal.fire({
      title: 'Change Status to ' + active,
      text: 'Are you sure you want to keep genie ' + active,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes',
      cancelButtonText: 'No',
      confirmButtonColor: '#444F34',
      cancelButtonColor: '#AB4D21',
      reverseButtons: true,
      allowOutsideClick: false,
      allowEscapeKey: false,
    }).then((result) => {
      if (result.value) {
        this.genieService.changeGenieStatus(genieId).subscribe(result => {
          if (result?.data.success) {
            this.alertService.success('Genie successfully ' + active);
            const eventmodel = {
              tab: this.manageTabs,
              reload: true,
              currentPage: this.currentPage,
            };
            this.genieService.updatemanageGenieListSubject.next(eventmodel);
          }
          else {
            this.alertService.error(result?.data.message);
          }
        });
      }
    });
  }

  ChangeEvaluationStatus(genieId: any) {
    Swal.fire({
      title: 'Change Status to Evaluation',
      text: 'Are you sure you want to keep genie in Evaluation',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes',
      cancelButtonText: 'No',
      confirmButtonColor: '#444F34',
      cancelButtonColor: '#AB4D21',
      reverseButtons: true,
      allowOutsideClick: false,
      allowEscapeKey: false,
    }).then((result) => {
      if (result.value) {
        this.genieService.changeEvaluationStatus(genieId).subscribe(result => {
          if (result?.data.success) {
            this.alertService.success('Genie successfully updated');
            const eventmodel = {
              tab: this.manageTabs,
              reload: true,
              currentPage: this.currentPage,
            }
            this.genieService.updatemanageGenieListSubject.next(eventmodel);
          }
          else {
            this.alertService.error(result.data.message);
          }
        });
      }
    });
  }

  addGenieOtherInfomartion(item: any): void {
    this.hasGenieOtherInfoVisible = !this.hasGenieOtherInfoVisible;
    this.genieModelId = item.genieId;
    this.genieModelData = item;
    document.body.classList.add('overflow-hidden');
  }
  openAddGenieInfoVideo(item: any): void {
    this.hasGenieIntroVideosVisible = !this.hasGenieIntroVideosVisible;
    this.genieModelId = item.genieId;
    document.body.classList.add('overflow-hidden');
  }
  sendAutoGeneratedPassword(genieId: any, genieEmail: any): void {
    this.genieService
      .changePasswordForGenieByAdmin(genieId)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        if (result?.data) {
          const message =
            'System Generated Password has been sent to the ' +
            genieEmail +
            ' successfully!';
          this.alertService.success(message);
        }
      });
  }

  closeAsideComponent(event: any): void {
    if (event.apiCalled) {
      const eventmodel = {
        tab: this.manageTabs,
        reload: true,
        currentPage: this.currentPage,
      };
      this.genieService.updatemanageGenieListSubject.next(eventmodel);
    }

    this.hasCustomNotificaionVisible = event.isClose;
    this.hasGenieOtherInfoVisible = event.isClose;
    this.hasGenieIntroVideosVisible = event.isClose;

    document.body.classList.remove('overflow-hidden');
  }
  //getFilePathUrl(index,x) {
  //  var filePath = null;
  //  var model = {
  //    "contentId": x.genieId,
  //    "contentPath": x.filePath
  //  }
  //  var finalModel = {
  //    "collection": [model]
  //  }
  //  this.fileService.getFileUrl(finalModel).pipe(takeUntil(this.ngUnsubscribe$)).subscribe(x => {
  //    filePath = x?.data[0]?.renderViewPath;
  //    this.collection[index].genieSrc = filePath;
  //  });

  //}
  onChangePageSize(event: any): void {
    this.emitChangePageSize.emit(this.pagingModel.pageSize);
  }

  getInitials(name: string): string {
    const names = name.split(' ')
    let initials = names[0].substring(0, 1).toUpperCase();
    if (names.length > 1) {
        initials += names[names.length - 1].substring(0, 1).toUpperCase();
    }
    return initials;
  }

  getRandomBackgroundColor() {
    const primaryColor = "#fb923c";
    const alternativeColors = [ "#F6C8B1", "#ff7e47", "#ef6125", "#f97316", "#fb923c" ];
    const randomColor = alternativeColors[Math.floor(Math.random() * alternativeColors.length)];
    return randomColor !== primaryColor ? randomColor : primaryColor;
  }

  handleImageError(event: Event, item: any): void {
    item.showInitials = true;
    (event.target as HTMLImageElement).style.display = 'none';
  }

  handleGenieStatus(data: any, tabStatusId: number) {
    const initialState = {
      animated: true,
      backdrop: true,
      ignoreBackdropClick: true,
      keyboard: false,
      class: 'modal-dialog-centered confirmationModal',
      initialState: {
        data: `<p class="mb-3 fw400 px-5">Are you sure you want to send <br/>  ${data?.fullName} to <strong>${tabStatusId === 4 ? 'active' : 'to be reviewed'}</strong>.</p>`,
        imagePath: './assets/images/illustrations/genie.png',
        value: true,
      }
    };
    this.modalRef = this.modalService.show(ConfirmationModalComponent, initialState);
    this.modalRef.content?.emitResponse
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res: any) => {
        if (res) {
          const eventmodel = {
            tab: this.manageTabs,
            reload: true,
            currentPage: 1,
          };
          this.genieService.updatemanageGenieListSubject.next(eventmodel);
          const model = {
            genieId: data.genieId,
            manageTab: tabStatusId,
          }
          this.genieService.UpdateGenieStatus(model)
            .pipe(takeUntil(this.ngUnsubscribe$))
            .subscribe(result => {
              if (result?.data) {
                this.router.navigate(['/genie/list', tabStatusId]);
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
  joinName(displayName: string): string {
    if (!displayName) {
      return '';
    }
    return displayName.trim().replace(/\s+/g, '-').toLowerCase();
  }

  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }
}
