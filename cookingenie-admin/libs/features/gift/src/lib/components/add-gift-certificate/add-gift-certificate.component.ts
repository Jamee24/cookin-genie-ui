import { Component, EventEmitter, Input, OnDestroy, OnInit, Output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { GiftsManagementService, IgiftCertificate, IGiftCertificateValidity, GiftTypes } from '@cookingenie/utility';
import { Guid } from 'guid-typescript';
import * as moment from 'moment';
import { ToastrService } from 'ngx-toastr';
import { Subject, takeUntil } from 'rxjs';
import * as _ from "lodash";

@Component({
  selector: 'app-add-gift-certificate',
  templateUrl: './add-gift-certificate.component.html',
  styleUrls: ['./add-gift-certificate.component.scss'],
})
export class AddGiftCertificateComponent implements OnInit, OnDestroy {
  @Output() emitCloseEvent = new EventEmitter();
  @Input() giftId: any;
  @Input() giftDetail: any;
  public obj = { apiCalled: false, isClose: false };
  public giftCertificateModel = {} as IgiftCertificate;
  public giftCertificateValidity = {} as IGiftCertificateValidity;
  public giftTypes = GiftTypes;
  public emitObj = { apiCalled: false, isClose: false };
  public minDate: Date;
  public minDateSecond: Date;
  public minQty = 1;
  public maxDefaultDate: Date;
  public isButtonDisabled = false;
  public config = {
    isAnimated: true,
    showWeekNumbers: false,
    containerClass: 'theme-dark-blue',
    dateInputFormat: 'MM-DD-YYYY',
    selectFromOtherMonth: true,
    adaptivePosition: true,
  };
  public ngUnsubscribe$ = new Subject();

  constructor(
    private alertService: ToastrService,
    private giftsManagementService: GiftsManagementService,
    public datepipe: DatePipe
  ) {
    this.minDate = new Date();
    this.giftCertificateModel.giftCertificateValidity =
      this.giftCertificateValidity;
    this.maxDefaultDate = new Date();

    this.maxDefaultDate.setDate(this.maxDefaultDate.getDate() + 30);
  }

  ngOnInit(): void {
    this.getGiftCertificateById();
  }

  handler() {
    this.minDateSecond = new Date(
      this.giftCertificateModel.giftCertificateValidity.validFrom
    );
    this.minDateSecond.setDate(this.minDateSecond.getDate());
  }

  getGiftCertificateById() {
    this.giftCertificateModel.id =
      this.giftId == null ? Guid.createEmpty().toString() : this.giftDetail.id;
    this.giftCertificateModel.fileId =
      this.giftId == null ? Guid.EMPTY : this.giftDetail.fileId;
    this.giftCertificateModel.giftPrice =
      this.giftId == null ? null : this.giftDetail.giftPrice;
    this.giftCertificateModel.giftType =
      this.giftId == null ? null : this.giftDetail.giftType;
    this.giftCertificateModel.isActive =
      this.giftId == null ? null : this.giftDetail.isActive;
    this.giftCertificateModel.name =
      this.giftId == null ? null : this.giftDetail.name;
    this.giftCertificateModel.qty =
      this.giftId == null ? null : this.giftDetail.totalCertificate;
    this.giftCertificateModel.giftCertificateValidity.validFrom =
      this.giftId == null
        ? this.minDate
        : moment(this.giftDetail.validFrom).toDate();
    this.giftCertificateModel.giftCertificateValidity.validTo =
      this.giftId == null
        ? this.maxDefaultDate
        : moment(this.giftDetail.validTill).toDate();
    if (
      Date.parse(
        this.datepipe.transform(
          this.giftCertificateModel.giftCertificateValidity.validFrom,
          'MM-dd-yyyy'
        )
      ) > Date.parse(this.datepipe.transform(this.minDate, 'MM-dd-yyyy'))
    ) {
      this.minDate = new Date();
    } else {
      this.minDate = new Date(
        this.datepipe.transform(
          this.giftCertificateModel.giftCertificateValidity.validFrom
        )
      );
    }
    this.minQty = this.giftId == null ? 1 : this.giftDetail.totalCertificate;
  }

  submit(): void {
    this.isButtonDisabled = true;
    const validTo = Date.parse(this.datepipe.transform(this.giftCertificateModel?.giftCertificateValidity?.validTo, 'MM-dd-yyyy') ?? '');
    const validFrom = Date.parse(this.datepipe.transform(this.giftCertificateModel?.giftCertificateValidity?.validFrom, 'MM-dd-yyyy') ?? '');
    if (validTo < validFrom) {
      this.alertService.info('Till date should be greater than ' + validFrom);
      this.isButtonDisabled = false;
      return;
      // tslint:disable-next-line: max-line-length
    } else if (validFrom > validTo) {
      this.alertService.info('Start date should be less than ' + validTo);
      this.isButtonDisabled = false;
      return;
    } else {
      const payload = _.cloneDeep(this.giftCertificateModel);
      payload.giftCertificateValidity.validFrom = this.datepipe.transform(this.giftCertificateModel.giftCertificateValidity.validFrom);
      payload.giftCertificateValidity.validTo = this.datepipe.transform(this.giftCertificateModel.giftCertificateValidity.validTo);
      payload.id = this.giftId == null ? Guid.createEmpty().toString() : this.giftDetail.giftCertificateId;
      payload.isActive = true;
      payload.fileId = Guid.EMPTY;
      payload.giftType = this.giftTypes[0].id;
      // this.giftCertificateModel.giftCertificateValidity.validFrom =
      //   this.datepipe.transform(
      //     this.giftCertificateModel.giftCertificateValidity.validFrom
      //   );
      // this.giftCertificateModel.giftCertificateValidity.validTo =
      //   this.datepipe.transform(
      //     this.giftCertificateModel.giftCertificateValidity.validTo
      //   );
      // this.giftCertificateModel.id =
      //   this.giftId == null
      //     ? Guid.createEmpty().toString()
      //     : this.giftDetail.giftCertificateId;
      // this.giftCertificateModel.isActive = true;
      // this.giftCertificateModel.fileId = Guid.EMPTY;
      // this.giftCertificateModel.giftType = this.giftTypes[0].id;
      this.giftsManagementService.insertGiftCertificate(payload).pipe(takeUntil(this.ngUnsubscribe$)).subscribe(() => {
        this.obj.apiCalled = true;
        this.isButtonDisabled = false;
        if (this.giftId == null) {
          this.alertService.success('Gift card added successfully');
        } else {
          this.alertService.success('Gift card updated successfully');
        }
        this.closeComponent();
      });
    }
  }
  closeComponent(): void {
    this.emitCloseEvent.emit(this.obj);
  }
  cancel(): void {
    this.obj.apiCalled = false;
    this.closeComponent();
  }

  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }
}
