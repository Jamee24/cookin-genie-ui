import { Component, EventEmitter, Output, Input } from '@angular/core';
import { GiftsManagementService, IAssignGiftCertificate, GiftAssingType } from '@cookingenie/utility';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-assign-gift-certificate',
  templateUrl: './assign-gift-certificate.component.html',
  styleUrls: ['./assign-gift-certificate.component.scss'],
})
export class AssignGiftCertificateComponent {
  @Output() emitCloseEvent = new EventEmitter();
  @Input() giftId: any;
  @Input() giftDetail: any;
  @Input() gifDetailtId: any;
  public editModel = {} as IAssignGiftCertificate;

  public emitObj = { apiCalled: false, isClose: false };

  constructor(
    private alertService: ToastrService,
    private giftsManagementService: GiftsManagementService
  ) {}

  submit(): void {
    this.editModel.giftDetailId = this.gifDetailtId;
    this.editModel.giftId = this.giftId;
    this.editModel.assignType = GiftAssingType[0].value;
    this.giftsManagementService
      .assignedGiftCertificate(this.editModel)
      .subscribe(() => {
        this.alertService.success('Gift card assigned successfully');
        this.emitObj.apiCalled = true;
        this.closeComponent();
      });
  }
  closeComponent(): void {
    this.emitCloseEvent.emit(this.emitObj);
  }
  cancel(): void {
    this.emitObj.apiCalled = false;
    this.closeComponent();
  }
}
