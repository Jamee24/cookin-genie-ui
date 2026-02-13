/* eslint-disable @typescript-eslint/no-explicit-any */
import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { GiftsManagementService, PrintGiftCertificateBarService, GiftAssingType } from '@cookingenie/utility';
@Component({
  selector: 'app-print-gift-certification',
  templateUrl: './print-gift-certification.component.html',
  styleUrls: ['./print-gift-certification.component.scss'],
})
export class PrintGiftCertificationComponent implements OnInit {
  @Output() emitClosePrintEvent = new EventEmitter();
  public emitObj = { apiCalled: false, isClose: false };
  public amount: any;
  public name: any;
  public validTill: any;
  public giftCode: any;
  public giftDetailId: any;
  public status: null | undefined;
  public giftId: any;
  constructor(
    private alertService: ToastrService,
    private giftsManagementService: GiftsManagementService,
    private printGiftCertificateBarService: PrintGiftCertificateBarService
  ) {}

  ngOnInit(): void {
    const subscription =
      this.printGiftCertificateBarService.printGiftCertificateObs.subscribe(
        (result) => {
          this.amount = result.amount;
          this.name = result.name;
          (this.validTill = result.validTill),
            (this.giftCode = result.giftCode),
            (this.giftDetailId = result.giftDetailId),
            (this.giftId = result.giftId),
            (this.status = result.status);
        }
      );
    subscription.unsubscribe();
  }

  toggleBar() {
    this.printGiftCertificateBarService.toggleEditBar({
      amount: '',
      name: '',
      validTill: '',
      giftCode: '',
      flag: false,
    });
  }

  Assing() {
    const model = {
      giftId: this.giftId,
      giftDetailId: this.giftDetailId,
      assigneeName: null,
      assigneePhone: null,
      assigneeEmail: null,
      assignType: GiftAssingType[1].value,
    };
    this.giftsManagementService
      .assignedGiftCertificate(model)
      .subscribe(() => {
        this.alertService.success('Gift card assigned successfully');
        this.emitObj.apiCalled = true;
        window.print();
        this.toggleBar();
        this.closeComponent();
      });
  }
  closeComponent(): void {
    this.emitClosePrintEvent.emit(this.emitObj);
  }
  cancel(): void {
    this.emitObj.apiCalled = false;
    this.closeComponent();
  }
}
