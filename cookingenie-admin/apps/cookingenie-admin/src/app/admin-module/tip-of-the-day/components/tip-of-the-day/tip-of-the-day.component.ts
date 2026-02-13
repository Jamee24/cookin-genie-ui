import { Component, OnInit } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { takeUntil } from 'rxjs/internal/operators/takeUntil';
import { Subject } from 'rxjs/internal/Subject';
import { IFilterModel, ItemTipOfTheDay } from '../../models/tip';
import { TipServiceService } from '../../services/tip-service.service';

@Component({
  selector: 'app-tip-of-the-day',
  templateUrl: './tip-of-the-day.component.html',
  styleUrls: ['./tip-of-the-day.component.scss'],
})
export class TipOfTheDayComponent implements OnInit {
  dataList = [];
  totalRecords = 0;
  public itemTipOfTheDayModel = {} as ItemTipOfTheDay;
  public filterModel = {} as IFilterModel;
  public hasNoDataFound = false;
  public ngUnsubscribe$ = new Subject();
  public editId: any = null;
  public isActive: any;
  public pagingDisabled = false;

  constructor(
    private tipService: TipServiceService,
    private alertService: ToastrService
  ) {}

  ngOnInit(): void {
    this.filterModel.page = 1;
    this.filterModel.perPage = 10;
    this.tipOfTheDayList();
  }

  tipOfTheDayList() {
    this.tipService.TipOfTheDayList(this.filterModel).subscribe((result) => {
      if (result?.data) {
        this.dataList = result?.data;
        this.totalRecords = result?.data[0].totalRecord;
        this.hasNoDataFound = this.dataList.length > 0 ? false : true;
      };
      let activeTip = this.dataList.find((obj) => obj.isActive == true);
      if (activeTip != undefined) {
        this.isActive = true;
      }
      this.pagingDisabled = false;
    });
  }

  deleteTag(id) {
    this.tipService
      .DeleteTipOfTheDay(id)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        this.alertService.success('Tip deleted successfully');
        this.tipOfTheDayList();
      });
  }

  update(tip) {
    this.editId = tip.tipOfTheDayId;
    this.itemTipOfTheDayModel.tipOfTheDayId = tip.tipOfTheDayId;
    this.itemTipOfTheDayModel.tip = tip.tip;
  }

  cancel() {
    this.itemTipOfTheDayModel = {} as ItemTipOfTheDay;
    this.editId = null;
  }

  submit() {
    if (this.isActive == true && this.editId == null) {
      this.alertService.warning(
        'Already a Tip of the Day is Active you can update it! '
      );
      this.cancel();
      return;
    }
    var model = {
      TipOfTheDayId: this.itemTipOfTheDayModel.tipOfTheDayId,
      Tip: this.itemTipOfTheDayModel.tip,
    };
    this.tipService
      .AddTipOfTheDay(model)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        if (this.editId != null) {
          this.alertService.success('Tip of the Day updated successfully');
        } else {
          this.alertService.success('Tip of the Day added successfully');
        }
        this.cancel();
        this.tipOfTheDayList();
      });
  }

  loadPage(page: number): void {
    this.pagingDisabled = true;
    this.filterModel.page = page;
    this.tipOfTheDayList();
  }
}
