/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  AfterViewInit,
  Component,
  EventEmitter,
  OnInit,
  Output,
} from '@angular/core';
import {
  FormBuilder,
  FormsModule,
  NgForm,
  ReactiveFormsModule,
} from '@angular/forms';
import { Guid } from 'guid-typescript';
import * as moment from 'moment';
import { ToastrService } from 'ngx-toastr';
import { Subject, takeUntil } from 'rxjs';
import { GenieService, SafeUrlPipe } from '@cookingenie/utility';
import { DomSanitizer } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';

@Component({
  selector: 'app-candidate-information-modal',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, SafeUrlPipe, BsDatepickerModule],
  templateUrl: './candidate-information-modal.component.html',
  styleUrls: ['./candidate-information-modal.component.scss'],
})
export class CandidateInformationModalComponent
  implements OnInit, AfterViewInit {
  @Output() emitCloseEvent = new EventEmitter<any>();
  @Output() emitResponseEvent = new EventEmitter<any>();
  public culinaryDetails: any = null;
  public servSafeDetails: any = null;
  public genieId: any;
  public type = '';
  public modalTitle = '';
  public certificateId: any;
  public today = new Date();
  public config = {
    isAnimated: true,
    showWeekNumbers: false,
    containerClass: 'theme-green',
    dateInputFormat: 'MM-DD-YYYY',
  };
  private ngUnsubscribe$ = new Subject();
  public yearsOfExperience = null;
  selectedExperienceId: any;
  public servSafePath: any = null;
  public CertificateStatus = false;
  public Remark = '';
  public expiryDate: any;
  public experienceId: any;
  public pdfSrc: any = '';
  public certificateName: any;
  fileExtension: any;
  public extensionType = false;
  emptyExperienceId: string = Guid.EMPTY;
  public formSubmitted = false;

  constructor(
    private alertService: ToastrService,
    private genieService: GenieService,
    private fb: FormBuilder,
    private sanitizer: DomSanitizer
  ) { }

  ngOnInit(): void {
    this.getYearsOfExperience();
  }

  ngAfterViewInit(): void {
    this.getGenieCulinaryDetails();
    this.getGenieServSafeDetails();
  }

  closeComponent(): void {
    this.emitCloseEvent.emit(true);
  }

  handleExperienceChange(event: any) {
    this.selectedExperienceId = event.target.value;
  }

  handleDateChange(newDate: Date) {
    this.expiryDate = newDate;
  }
  handleStatusChange(status: any) {
    this.CertificateStatus = status;
  }

  onSubmit(form?: NgForm): void {
    this.formSubmitted = true;
    if (form?.invalid) {
      form.control.markAllAsTouched();
      return;
    } else {
      if (this.type == 'culinary') {
        if (!this.selectedExperienceId) {
          this.closeComponent();
          return;
        }
        const model = {
          genieId: this.genieId,
          experienceId: this.selectedExperienceId,
        };
        this.genieService.updateCulinaryDetails(model).subscribe((res) => {
          if (res?.data) {
            this.alertService.success('Details Updated successfully');
            this.emitResponseEvent.emit(true);
          }
        });
      }
      if (this.type == 'certification') {
        if (!this.CertificateStatus && !this.Remark) {
          this.alertService.warning('Please add required fields');
          return;
        }
        const mod = {
          genieId: this.genieId,
          certificateExpiryDate: moment(this.expiryDate).format('YYYY-MM-DD'),
          certificateStatus: this.CertificateStatus,
          certificateId: this.certificateId,
          remark: this.Remark,
        };
        this.genieService.updateServSafeDetails(mod).subscribe((res) => {
          if (res?.data) {
            this.alertService.success('Details Updated successfully');
            this.emitResponseEvent.emit(true);
          }
        });
      }
    }
  }

  getYearsOfExperience(): void {
    this.genieService
      .GetYearsOfExperience()
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        if (res?.data) {
          this.yearsOfExperience = res?.data;
        }
      });
  }

  getGenieCulinaryDetails(): void {
    if (this.genieId != Guid.EMPTY) {
      this.genieService
        .GetCulinaryDetails(this.genieId)
        .pipe(takeUntil(this.ngUnsubscribe$))
        .subscribe((res) => {
          if (res?.data) {
            this.culinaryDetails = res?.data;
            this.experienceId =
              this.culinaryDetails.experienceId != this.emptyExperienceId
                ? this.culinaryDetails.experienceId
                : null;
          }
        });
    }
  }

  openResume(data: any): void {
    window.open(data, '_blank');
  }

  getGenieServSafeDetails(): void {
    if (this.genieId != Guid.EMPTY) {
      this.genieService
        .GetCertificationDetails(this.genieId)
        .pipe(takeUntil(this.ngUnsubscribe$))
        .subscribe((res) => {
          if (res?.data) {
            this.servSafeDetails = res?.data.find(
              (x: any) => x.certificateId == this.certificateId
            );
            this.expiryDate = moment(
              this.servSafeDetails.certificateExpiryDate
            ).toDate();
            this.CertificateStatus = this.servSafeDetails.certificateStatus;
            this.servSafePath = this.servSafeDetails.certificateFilePath;
            this.certificateName = this.servSafeDetails.certificateName;
            this.Remark = this.servSafeDetails.remark;
            // this.servSafePath = this.sanitizer.bypassSecurityTrustResourceUrl(res.servSafePath);
            this.fileExtension = this.servSafeDetails.certificateFilePath
              ?.split('.')
              .pop()
              ?.toLowerCase();
            if (this.fileExtension === 'pdf') {
              this.extensionType = true;
            } else {
              this.extensionType = false;
            }
          }
        });
    }
  }
}
