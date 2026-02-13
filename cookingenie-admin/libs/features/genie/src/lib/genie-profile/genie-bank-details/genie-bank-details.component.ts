import { Component, Input, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { debounceTime } from 'rxjs/operators';
import { SurveyService, SlideInOutAnimation } from '@cookingenie/utility';

@Component({
  selector: 'app-genie-bank-details',
  templateUrl: './genie-bank-details.component.html',
  styleUrls: ['./genie-bank-details.component.scss'],
  animations: [SlideInOutAnimation],
})
export class GenieBankDetailsComponent implements OnInit {
  @Input('InputGenieId') genieId: any;
  @Input() manageGenieTabId: any;
  @Input() layoutType: number = 1;
  public hasGenieBankModalVisible = false;
  public onlyPaymentMethod = false;
  public genieModelId = null;
  public geniePayoutList = [];
  public makesetprimaryDisable = false;

  constructor(
    private surveyService: SurveyService,
    private alertService: ToastrService
  ) {}

  ngOnInit(): void {
    this.getGeniePayoutList(this.genieId);
  }

  openAddGenieBankDetail(): void {
    this.hasGenieBankModalVisible = !this.hasGenieBankModalVisible;
    this.genieModelId = this.genieId;
    document.body.classList.add('overflow-hidden');
  }

  closeAsideComponent(event): void {
    if (event) {
      this.getGeniePayoutList(this.genieId);
    }
    this.hasGenieBankModalVisible = event.isClose;
    document.body.classList.remove('overflow-hidden');
  }

  getGeniePayoutList(genieId): void {
    this.surveyService.GetGeniePayoutMethodList(genieId).subscribe((result) => {
      if (result?.data) {
        this.geniePayoutList = result.data.collection;
        this.onlyPaymentMethod = true;
      }
    });
  }

  deletePayoutMethod(id): void {
    this.surveyService.DeleteGeniePayoutMethod(id).subscribe((result) => {
      if (result?.data) {
        this.getGeniePayoutList(this.genieId);
      }
    });
  }

  setPrimary(id: any, event: any) {
    this.makesetprimaryDisable = true;
    if (this.geniePayoutList.length == 1) {
      this.alertService.warning(
        'Can not change primary status of only added payment method'
      );
      this.makesetprimaryDisable = true;
      return;
    } else {
      this.surveyService
        .SetPrimaryGeniePayoutMethod(id)
        .pipe(debounceTime(500))
        .subscribe((res: any) => {
          if (res?.data) {
            this.makesetprimaryDisable = false;
            this.alertService.success('Primary status updated successfully');
            this.getGeniePayoutList(this.genieId);
          }
        });
    }
  }
}
