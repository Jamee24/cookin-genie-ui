/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  Component,
  Inject,
  OnDestroy,
  OnInit,
  ViewChild,
  ViewContainerRef,
  ViewEncapsulation,
} from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { take, takeUntil } from 'rxjs/operators';
import { BsModalRef, BsModalService, ModalOptions } from 'ngx-bootstrap/modal';
import { Subject } from 'rxjs';
import { UpdateApplicationDetailComponent } from '../update-application-detail/update-application-detail.component';
import { GenieService, ApplicationConstant, RoleTypes, WindowRef, SlideInOutAnimation, GenieScheduleService } from '@cookingenie/utility';
import { Guid } from 'guid-typescript';
import { ToastrService } from 'ngx-toastr';
import { environment as env } from '@env/environment';

import { ConfirmationModalComponent, CandidateInformationModalComponent, GenieConfigurationModalComponent, NotifyModalComponent } from '@cookingenie/dialog';

@Component({
  selector: 'app-genie-profile',
  templateUrl: './genie-profile.component.html',
  styleUrls: ['./genie-profile.component.scss'],
  animations: [SlideInOutAnimation],
  encapsulation: ViewEncapsulation.None,
})
export class GenieProfileComponent implements OnInit, OnDestroy {
  @ViewChild('updateDocumentContainer', { read: ViewContainerRef }) private updateDocumentContainer!: ViewContainerRef;
  @ViewChild('informationTempContainer', { read: ViewContainerRef }) private informationTempContainer!: ViewContainerRef;
  @ViewChild('configurationTempContainer', { read: ViewContainerRef }) private configurationTempContainer!: ViewContainerRef;
  public newAvailabilityFeatureFlag = env.features.genieAvilabilityCalendar;
  public genieData: any = null;
  public genieId: any;
  public manageGenieTabId: any;
  public bsModalRef?: any = BsModalRef;
  public hasUpdateDocumentVisible = false;
  private updateDocumentRef: any;
  private informationTemplateRef: any;
  public hasActiveTabIndex = 1;
  public hasOrdersTabHide = false;
  private roleTypes = RoleTypes;
  private permissions = ApplicationConstant.GlobalPermissions;
  private ngUnsubscribe$ = new Subject<boolean>();
  public disableInterviewDenyButton = false;
  public disableInterviewAllowButton = false;
  public disableOnBoardingDenyButton = false;
  public disableOnBoardingAllowButton = false;
  public applicationDetails: any = null;
  public culinaryDetails: any = null;
  public certificateDetails: any = null;
  public taxInformation: any[] = [];
  public configuration: any;
  public candidateInfoModalVisible = false;

  public hasGenieIntroVideosVisible = false;
  public hasGenieCoverImageVisible = false;
  public genieCoverImageList: any = [];
  public genieIntroVideoData: any = null;
  public hasConfigurationModalVisible = false;
  private configurationTemplateRef: any;

  constructor(
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private bsModalService: BsModalService,
    private genieService: GenieService,
    private alertService: ToastrService,
    private genieScheduleService: GenieScheduleService
  ) {
    this.activatedRoute.params.pipe(take(1), takeUntil(this.ngUnsubscribe$)).subscribe((params) => {
      if (params['id']) {
        this.genieId = params['id'];
      }
    });

    this.genieService.updateAllowButtonStatusData
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((x) => {
        if (x != null && x.apicalled) {
          this.getAllowButtonCondition();
        }
      });
  }

  ngOnInit(): void {
    this.genieService.updatemanageGenieListData
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((data) => {
        if (data) {
          data.reload = true;
          // this.genieService.updatemanageGenieListSubject.next(data);
        }
      });
    if (
      WindowRef.identity &&
      WindowRef.identity.roleId === this.roleTypes.SubAdmin
    ) {
      const isPresent = WindowRef.identity.permissionList.some(
        (el: any) => el.id === this.permissions.Order
      );
      if (!isPresent) {
        this.hasOrdersTabHide = true;
      }
    }
    this.genieService.updateApplicationDetailData
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        if (result) {
          this.getGenieApplicationDetails();
        }
      });
  }

  getGenieCoverImage() {
    this.genieService
      .GetGenieCoverImage(this.genieId)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        if (result?.data) {
          this.genieCoverImageList = result?.data;
        }
      });
  }

  getGenieIntroVideo(): void {
    this.genieService
      .getGenieIntroVideo(this.genieId)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        if (res?.data) {
          this.genieIntroVideoData = res?.data;
        }
      });
  }

  getAllowButtonCondition() {
    this.genieService
      .TobeReviewedStatus(this.genieId)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        this.disableInterviewAllowButton = result?.data;
      });
  }

  backtolist() {
    this.router.navigate([
      '/genie/list',
      !this.genieData?.statusId ? 3 : this.manageGenieTabId,
    ]);
  }

  getEmittedGenieData(event: any): void {
    this.genieData = event;
    this.manageGenieTabId = event.manageTab ? event.manageTab : 2;
    if (this.manageGenieTabId == 2) {
      this.getCertificationDetails();
      this.getGenieTaxInformation();
      this.getGenieCulinaryDetails();
      this.getGenieConfiguration();
      this.getAllowButtonCondition();
      this.getGenieApplicationDetails();
    }
  }

  getGenieApplicationDetails(): void {
    if (this.genieId != Guid.EMPTY) {
      this.genieService
        .GetGenieApplicationDetails(this.genieId)
        .pipe(takeUntil(this.ngUnsubscribe$))
        .subscribe((res) => {
          if (res?.data) {
            this.applicationDetails = res?.data;
          }
        });
    }
  }

  getGenieCulinaryDetails(): void {
    if (this.genieId != Guid.EMPTY) {
      this.genieService
        .GetCulinaryDetails(this.genieId)
        .pipe(takeUntil(this.ngUnsubscribe$))
        .subscribe((res) => {
          if (res?.data) {
            this.culinaryDetails = res?.data;
          }
        });
    }
  }

  getCertificationDetails(): void {
    if (this.genieId != Guid.EMPTY) {
      this.genieService
        .GetCertificationDetails(this.genieId)
        .pipe(takeUntil(this.ngUnsubscribe$))
        .subscribe((res) => {
          if (res?.data) {
            this.certificateDetails = res?.data;
          }
        });
    }
  }

  getGenieTaxInformation(): void {
    if (this.genieId != Guid.EMPTY) {
      this.genieService
        .GetGenieTaxInformationAdmin(this.genieId)
        .pipe(takeUntil(this.ngUnsubscribe$))
        .subscribe((res) => {
          if (res?.data) {
            this.taxInformation = res?.data;
          }
        });
    }
  }

  getGenieConfiguration(): void {
    if (this.genieId != Guid.EMPTY) {
      this.genieService
        .GetGenieConfiguration(this.genieId)
        .pipe(takeUntil(this.ngUnsubscribe$))
        .subscribe((res) => {
          if (res?.data) {
            this.configuration = res?.data;
          }
        });
    }
  }

  updateConfigurations(event: any): void {
    if (event && this.hasActiveTabIndex == 6) {
      this.getGenieConfiguration();
    }
  }

  openNotifyModal(type: string): void {
    const config: ModalOptions = {
      animated: true,
      backdrop: true,
      ignoreBackdropClick: true,
      keyboard: false,
      class: 'notifyModalWrapper modal-dialog-centered',
    };
    this.bsModalRef = this.bsModalService.show(NotifyModalComponent, config);
    this.bsModalRef.content.modalType = type;
    if (type == 'disqualified') {
      this.bsModalRef.content.modalTitle = 'Write the Reason for Disqualify';
      this.bsModalRef.content.submitButtonText = 'Disqualify';
      this.bsModalRef.content.genieId = this.genieId;
    } else if (type == 'qualified') {
      this.bsModalRef.content.modalTitle = 'Write the Reason for Qualify  ';
      this.bsModalRef.content.submitButtonText = 'Qualify';
      this.bsModalRef.content.genieId = this.genieId;
    } else if (type == 'notify') {
      this.bsModalRef.content.modalTitle = 'Notify Genie';
      this.bsModalRef.content.submitButtonText = 'Notify';
      this.bsModalRef.content.genieId = this.genieId;
    } else if (type == 'approve') {
      this.bsModalRef.content.genieName =
        this.genieData.genieUserDetailModel.fullName;
      this.bsModalRef.content.modalTitle = 'Write the Reason for Approve';
      this.bsModalRef.content.submitButtonText = 'Approve';
      this.bsModalRef.content.genieId = this.genieId;
    } else if (type == 'deny') {
      this.bsModalRef.content.modalTitle = 'Write the Reason for Deny';
      this.bsModalRef.content.submitButtonText = 'Deny';
      this.bsModalRef.content.genieName =
        this.genieData.genieUserDetailModel.fullName;
      this.bsModalRef.content.genieId = this.genieId;
    }
    this.bsModalRef.content.emitResponse
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res: any) => {
        if (res) {
          this.getNotifyResponse(type, res);
          this.bsModalRef?.hide();
        }
      });
  }

  getNotifyResponse(modalType?: any, value?: any): void {
    if (modalType == 'notify') {
      const model = {
        genieId: this.genieId,
        remark: value,
      };
      this.genieService
        .getNotifyCandidate(model)
        .pipe(takeUntil(this.ngUnsubscribe$))
        .subscribe((res) => {
          this.alertService.success('Submitted successfully.');
        });
    } else if (modalType == 'disqualified') {
      var interviewdisqualified = {
        genieId: this.genieId,
        statusId: 2,
        interviewreason: value,
      };
      this.genieService
        .getInterviewResult(interviewdisqualified)
        .pipe(takeUntil(this.ngUnsubscribe$))
        .subscribe((res) => {
          this.alertService.success('Submitted successfully.');
          var disqualifiedmodel = {
            tab: 1,
            reload: true,
            currentPage: 1,
          };
          this.genieService.updatemanageGenieListSubject.next(
            disqualifiedmodel
          );
          this.router.navigate(['/genie/list', 1]);
        });
    } else if (modalType == 'qualified') {
      var interviewqualified = {
        genieId: this.genieId,
        statusId: 1,
        interviewreason: value,
      };
      this.genieService
        .getInterviewResult(interviewqualified)
        .pipe(takeUntil(this.ngUnsubscribe$))
        .subscribe((res) => {
          this.alertService.success('Submitted successfully.');
          var qualifiedmodel = {
            tab: 1,
            reload: true,
            currentPage: 1,
          };
          this.genieService.updatemanageGenieListSubject.next(qualifiedmodel);
          this.router.navigate(['/genie/list', 1]);
        });
    } else if (modalType == 'deny') {
      var onBoardingDny = {
        genieId: this.genieId,
        Reason: value,
      };
      this.genieService
        .denyTobeReviewCandidate(onBoardingDny)
        .pipe(takeUntil(this.ngUnsubscribe$))
        .subscribe((res) => {
          this.alertService.success(
            this.genieData?.genieUserDetailModel?.fullName +
            ' has been rejected'
          );
          var denydmodel = {
            tab: 2,
            reload: true,
            currentPage: 1,
          };
          this.genieService.updatemanageGenieListSubject.next(denydmodel);
          this.router.navigate(['/genie/list', 2]);
        });
    } else if (modalType == 'approve') {
      var onBoardingApproved = {
        genieId: this.genieId,
        statusId: 2,
        Reason: value,
      };
      this.genieService
        .getOnboardingResult(onBoardingApproved)
        .pipe(takeUntil(this.ngUnsubscribe$))
        .subscribe((res) => {
          this.alertService.success(
            this.genieData?.genieUserDetailModel?.fullName +
            'has been approved.'
          );
          var approveddmodel = {
            tab: 2,
            reload: true,
            currentPage: 1,
          };
          this.genieService.updatemanageGenieListSubject.next(approveddmodel);
          this.router.navigate(['/genie/list', 2]);
        });
    }
  }

  openApproveGenieProfileModal() {
    const initialState = {
      animated: true,
      backdrop: true,
      ignoreBackdropClick: true,
      keyboard: false,
      class: 'modal-dialog-centered confirmationModal',
      initialState: {
        data: `<p class="mb-3 fw400 px-5">Are you sure you want to Approve <strong> ${this.genieData?.genieUserDetailModel?.fullName}</strong> profile. Genie will be moved to the active tab.</p>`,
        imagePath: './assets/images/illustrations/chef.png',
        confirmButtonText: 'Yes, Approve',
        value: 'approve',
      },
    };
    this.bsModalRef = this.bsModalService.show(
      ConfirmationModalComponent,
      initialState
    );
    this.bsModalRef.content?.emitResponse
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res: any) => {
        if (res) {
          const onBoardingApproved = {
            genieId: this.genieId,
          };
          this.genieService
            .allowTobeReviewCandidate(onBoardingApproved)
            .pipe(takeUntil(this.ngUnsubscribe$))
            .subscribe((res) => {
              this.bsModalRef.hide();
              this.alertService.success(
                this.genieData?.genieUserDetailModel?.fullName +
                ' has been approved.'
              );
              var approveddmodel = {
                tab: 2,
                reload: true,
                currentPage: 1,
              };
              this.genieService.updatemanageGenieListSubject.next(
                approveddmodel
              );
              this.router.navigate(['/genie/list', 2]);
            });
        }
      });
    this.bsModalRef.content?.emitClose
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res: any) => {
        if (res) {
          this.bsModalRef.hide();
        }
      });
  }

  openUpdateDocumentModal(event: any): void {
    this.hasUpdateDocumentVisible = !this.hasUpdateDocumentVisible;
    document.body.classList.add('overflow-hidden');
    setTimeout(() => {
      this.updateDocumentContainer.clear();
      this.updateDocumentRef = this.updateDocumentContainer.createComponent(
        UpdateApplicationDetailComponent
      );
      this.updateDocumentRef.instance.genieId = this.genieId;
      this.updateDocumentRef.instance.emitCloseEvent
        .pipe(takeUntil(this.ngUnsubscribe$))
        .subscribe((res: any) => {
          if (res) {
            this.closeUpdateDocumentComponent();
          }
        });
      this.updateDocumentRef.instance.emitResponseEvent
        .pipe(takeUntil(this.ngUnsubscribe$))
        .subscribe((res: any) => {
          if (res) {
            //this.getGenieApplicationDetails();
            this.closeUpdateDocumentComponent();
          }
        });
    }, 300);
  }

  closeUpdateDocumentComponent(): void {
    this.hasUpdateDocumentVisible = false;
    this.updateDocumentContainer.clear();
    document.body.classList.remove('overflow-hidden');
  }

  navTabChange(index: number): void {
    this.hasActiveTabIndex = index;
    sessionStorage.setItem('genieProfilActiveTabIndex', index.toString());
    switch (this.hasActiveTabIndex) {
      case 6:
        this.getGenieIntroVideo();
        this.getGenieCoverImage();
        this.getCertificationDetails();
        this.getGenieTaxInformation();
        this.getGenieCulinaryDetails();
        this.getGenieConfiguration();
        break;
      case 2:
      // this.monthStartIndex = new Date().getMonth();
      // this.getMonthlyAvailabilities();
      default:
        break;
    }
    // this.availabilityView = 1;
  }

  scrollToTopRef(el: HTMLElement) {
    setTimeout(() => {
      el.scrollIntoView({ behavior: 'smooth' });
    }, 500);
  }


  disableButton(event: any, manageTabId: any): void {
    //if (manageTabId == 1 && event.interviewStatus == null || event.interviewStatus != 6) {
    //  this.disableInterviewDenyButton = true;
    //  this.disableInterviewAllowButton = true;
    //}
    //if (manageTabId == 2 && event.onboardingStatus == null || event.onboardingStatus != 1) {
    //  this.disableOnBoardingDenyButton = true;
    //  this.disableOnBoardingAllowButton = true;
    //}
  }

  openCandidateInfoUpdateModal(event: any): void {
    if (event) {
      this.candidateInfoModalVisible = true;
      document.body.classList.add('overflow-hidden');
      setTimeout(() => {
        this.informationTempContainer.clear();
        this.informationTemplateRef =
          this.informationTempContainer.createComponent(
            CandidateInformationModalComponent
          );
        this.informationTemplateRef.instance.genieId = this.genieId;
        this.informationTemplateRef.instance.modalTitle = event.modalTitle;
        this.informationTemplateRef.instance.type = event.type;
        this.informationTemplateRef.instance.certificateId =
          event.certificateId;
        this.informationTemplateRef.instance.emitCloseEvent
          .pipe(takeUntil(this.ngUnsubscribe$))
          .subscribe((res: any) => {
            if (res) {
              this.closeCandidateInfoModal();
            }
          });
        this.informationTemplateRef.instance.emitResponseEvent
          .pipe(takeUntil(this.ngUnsubscribe$))
          .subscribe((res: any) => {
            if (res) {
              if (event.type == 'culinary') {
                // DO Something For Culinary
                this.getGenieCulinaryDetails();
              }
              if (event.type == 'certification') {
                // DO Something For Certification
                this.getCertificationDetails();
              }
              this.closeCandidateInfoModal();
            }
          });
      }, 300);
    }
  }

  closeCandidateInfoModal(): void {
    this.candidateInfoModalVisible = false;
    this.informationTempContainer.clear();
    document.body.classList.remove('overflow-hidden');
  }

  // GENIE INTRO VIDEO
  openAddGenieInfoVideo(): void {
    this.hasGenieIntroVideosVisible = !this.hasGenieIntroVideosVisible;
    document.body.classList.add('overflow-hidden');
  }
  closeAsideComponentIntroVideo(event): void {
    if (event.apiCalled) {
      this.getGenieIntroVideo();
    }
    this.hasGenieIntroVideosVisible = event.isClose;
    document.body.classList.remove('overflow-hidden');
  }

  // GENIE COVER IMAGE
  openGenieCoverImage(): void {
    this.hasGenieCoverImageVisible = !this.hasGenieCoverImageVisible;
    document.body.classList.add('overflow-hidden');
  }
  closeAsideComponentCoverImage(event): void {
    if (event.apiCalled) {
      this.getGenieCoverImage();
    }
    this.hasGenieCoverImageVisible = event.isClose;
    document.body.classList.remove('overflow-hidden');
  }

  // OPEN CONFIGURATION MODAL
  openConfigurationModal(event: any): void {
    if (event) {
      this.hasConfigurationModalVisible = true;
      document.body.classList.add('overflow-hidden');
      setTimeout(() => {
        this.configurationTempContainer.clear();
        this.configurationTemplateRef =
          this.configurationTempContainer.createComponent(
            GenieConfigurationModalComponent
          );
        this.configurationTemplateRef.instance.genieId = this.genieId;
        this.configurationTemplateRef.instance.modalTitle = event.modalTitle;
        this.configurationTemplateRef.instance.type = event.type;
        this.configurationTemplateRef.instance.emitCloseEvent
          .pipe(takeUntil(this.ngUnsubscribe$))
          .subscribe((res: any) => {
            if (res) {
              this.hasConfigurationModalVisible = false;
              document.body.classList.remove('overflow-hidden');
              this.getGenieConfiguration();
            }
          });
        this.configurationTemplateRef.instance.emitResponseEvent
          .pipe(takeUntil(this.ngUnsubscribe$))
          .subscribe((res: any) => {
            if (res) {
              this.hasConfigurationModalVisible = false;
              document.body.classList.remove('overflow-hidden');
            }
          });
      }, 500);
    }
  }

  // onChangeAvailabilityView(num: number): void {
  //   this.monthStartIndex = new Date().getMonth();
  //   if (this.availabilityView !== 1 && num === 1) {
  //     this.getMonthlyAvailabilities();
  //   }
  //   this.availabilityView = num;
  // }

  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }
}
