import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import {
  FormArray,
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Guid } from 'guid-typescript';
import { Subject } from 'rxjs';
import { take, takeUntil } from 'rxjs/operators';
import { GenieService } from '@cookingenie/utility';
import * as fileSaver from 'file-saver';
import { ToastrService } from 'ngx-toastr';
import * as moment from 'moment';

@Component({
  selector: 'app-update-application-detail',
  templateUrl: './update-application-detail.component.html',
  styleUrls: ['./update-application-detail.component.scss'],
})
export class UpdateApplicationDetailComponent implements OnInit {
  @Output() emitCloseEvent = new EventEmitter<any>();
  @Output() emitResponseEvent = new EventEmitter<any>();
  public config = {
    isAnimated: true,
    showWeekNumbers: false,
    containerClass: 'theme-green',
    dateInputFormat: 'MM-DD-YYYY',
  };
  public serviceAreaList = [];
  public updateDocumentForm!: FormGroup;
  public ngUnsubscribe$ = new Subject();
  public yearsOfExperience = null;
  public genieId: any;
  public manageGenieTabId: any;
  public cuisinesList = null;
  public applicationDetails = null;
  public downloadToolTip = '';
  servSafePath: any;

  constructor(
    private fb: FormBuilder,
    private genieService: GenieService,
    private activatedRoute: ActivatedRoute,
    private alertService: ToastrService
  ) {
    this.activatedRoute.params.pipe(take(1)).subscribe((params) => {
      if (params['id']) {
        this.genieId = params['id'];
      }
      if (params['tab']) {
        this.manageGenieTabId = params['tab'];
      }
    });
  }

  ngOnInit(): void {
    this.getYearsOfExperience();
    this.getGenieApplicationDetails();
    this.initForm();
    this.getCoverageArea();
    ////if (true) {
    ////  const control = this.updateDocumentForm.get('travellingCharges') as FormArray;
    ////  control.push(this.priceFrom())
    ////}
  }
  getCoverageArea() {
    this.genieService.coverageAreaCollection().subscribe((result) => {
      this.serviceAreaList = result?.data;
    });
  }
  initForm(): void {
    this.updateDocumentForm = this.fb.group({
      experienceId: ['', [Validators.required]],
      cuisines: [''],
      servSafeExpiryDate: [''],
      coverageArea: ['', [Validators.required]],
      serviceArea: [''],
      //travellingCharges: this.fb.array([]),
      backGroundVerified: [null, [Validators.required]],
    });
  }

  private priceFrom(): FormGroup {
    return this.fb.group({
      from: ['', [Validators.required]],
      to: ['', [Validators.required]],
      price: ['', [Validators.required]],
    });
  }

  getGenieApplicationDetails(): void {
    this.genieService
      .GetGenieApplicationDetails(this.genieId)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((res) => {
        if (res) {
          this.servSafePath = res?.data.servSafePath;
          this.applicationDetails = res?.data;
          // this.downloadToolTip = this.applicationDetails.serveSafePath != null ? 'Download ServSafe Certificate' : '';
          if (
            res.servSafeExpiryDate != null &&
            res?.data.servSafeExpiryDate != ''
          ) {
            res.servSafeExpiryDate = moment(
              res?.data.servSafeExpiryDate
            ).toDate();
          }
          if (
            res?.data?.backGroundVerified != null &&
            res?.data.backGroundVerified == 'Pass'
          ) {
            res.data.backGroundVerified = 1;
          } else if (
            res?.data.backGroundVerified != null &&
            res?.data.backGroundVerified == 'Fail'
          ) {
            res.data.backGroundVerified = 2;
          } else {
            res.data.backGroundVerified = null;
          }

          this.updateDocumentForm.patchValue(res?.data);
          if (this.updateDocumentForm.controls.coverageArea.value == 0) {
            this.updateDocumentForm.controls.coverageArea.setValue('');
          }
          if (
            this.updateDocumentForm.controls.experienceId.value == Guid.EMPTY
          ) {
            this.updateDocumentForm.controls.experienceId.setValue('');
          }
        }
      });
  }

  downloadServSafe(item: any) {
    if (item.servSafePath != null) {
      var fileNameSplit = item.servSafePath.split('.');
      var ext = fileNameSplit[fileNameSplit.length - 1];
      const mediamodel = {
        mediaType: 'ServSafeFile',
        fileId: Guid.EMPTY,
        extension: '.' + ext,
        actualPath: item.servSafePath,
      };
      this.genieService
        .downloadMedia(mediamodel)
        .pipe(takeUntil(this.ngUnsubscribe$))
        .subscribe((result) => {
          if (result?.data) {
            this.downloadFile(result?.data, item);
          }
        });
    } else {
      this.alertService.warning('ServSafe file not uploaded yet');
    }
  }
  downloadFile(result: any, filename: any): void {
    var fileNameSplit = filename.servSafePath.split('.');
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
    var file = new File([result], 'ServSafe', { type: mimeType });
    fileSaver.saveAs(file);
  }

  //public addMoreControls() {
  //  const control = this.fControl
  //  control.push(this.priceFrom())
  //}

  //public removeControls(i: number) {
  //  const control = this.fControl
  //  if (control.length > 1) {
  //    control.removeAt(i)
  //  }
  //}

  //get fControl() {
  //  const control = this.updateDocumentForm.get('travellingCharges') as FormArray;;
  //  return control;
  //}
  get f() {
    return this.updateDocumentForm.controls;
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

  closeComponent(): void {
    this.emitCloseEvent.emit(true);
  }

  onSubmitResponse(): void {
    this.updateDocumentForm.markAllAsTouched();
    if (this.updateDocumentForm.invalid) {
      return;
    } else {
      var model = {
        genieId: this.genieId,
        coverageArea: this.updateDocumentForm.value.coverageArea,
        experienceId: this.updateDocumentForm.value.experienceId,
        servSafeExpiryDate: this.updateDocumentForm.value.servSafeExpiryDate,
        serviceArea: this.updateDocumentForm.value.serviceArea,
        backGroundVerified: this.updateDocumentForm.value.backGroundVerified,
      };
      this.genieService
        .UpdateApplicationDetail(model)
        .pipe(takeUntil(this.ngUnsubscribe$))
        .subscribe((result) => {
          if (result?.data) {
            this.genieService.updateApplicationDetailSubject.next(true);
            this.alertService.success('Details Updated successfully');
            //this.closeComponent();
          }
        });
      this.emitResponseEvent.emit(true);
    }
  }
}
