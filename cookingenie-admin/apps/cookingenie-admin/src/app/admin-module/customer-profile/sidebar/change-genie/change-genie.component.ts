import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Guid } from 'guid-typescript';
import { ToastrService } from 'ngx-toastr';
import { concat, Observable, of, Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { ZipCodeSearchService, popupsize, ConfirmationDialogService, zipSearchFilterModel, OrderService, IOrders } from '@cookingenie/utility';

@Component({
  selector: 'app-change-genie',
  templateUrl: './change-genie.component.html',
  styleUrls: ['./change-genie.component.scss'],
})
export class ChangeGenieComponent implements OnInit {
  @Output() emitCloseEvent = new EventEmitter();
  @Input() orderData = {} as IOrders;
  public orderId = Guid.EMPTY;
  private obj = { apiCalled: false, isClose: true };
  public zipSearchFilterModel!: zipSearchFilterModel;
  private ngUnsubscribe$ = new Subject<void>();
  public genieCollection = [];
  searchKey = '';
  public people$: Observable<any>;
  public peopleInput$ = new Subject<string>();
  public peopleLoading = false;
  customer: any;
  constructor(
    private _alertService: ToastrService,
    private zipCodeSearchService: ZipCodeSearchService,
    private orderService: OrderService,
    private confirmationDialogService: ConfirmationDialogService
  ) { }

  ngOnInit(): void {
    this.getGenieList();
  }
  closeComponent(): void {
    this.emitCloseEvent.emit(this.obj);
  }

  getGenieList() {
    var genieData = {
      fileId: '00000000-0000-0000-0000-000000000000',
      filePath: '',
      text: this.orderData.orderGenieInfo.genieName,
      value: this.orderData.orderGenieInfo.genieId,
    };
    this.customer = genieData;
    var model = {
      searchKey: this.searchKey,
      scheduleDate: this.orderData.orderInfo.scheduleDate,
      fromTime: this.orderData.orderInfo.fromTime,
      toTime: this.orderData.orderInfo.toTime,
      GenieId: this.orderData.orderGenieInfo.genieId,
      isHostCustomer: this.orderData.orderCustomerInfo.isHostCustomer,
    };
    this.zipCodeSearchService
      .GetGenieZipSearch(model)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        if (result) {
          setTimeout(() => {
            this.genieCollection = [];
            this.genieCollection = result?.data;
            this.genieCollection.push(genieData);
          }, 1000);
        }
      });
  }

  trackByFn(item: any): void {
    return item;
  }

  submit() {
    this.confirmationDialogService.confirm('Cancel', 'Are you sure you want to reassign ' + this.orderData.orderGenieInfo.genieName + ' with ' + this.customer.text + ' ?', 'Yes', 'No', popupsize, true).then((confirmed) => {
      if (confirmed) this.swapGenie();
    }).catch(() => { });
  }

  swapGenie() {
    var genieModel = {
      orderId: this.orderData.orderInfo.orderId,
      genieId: this.customer.value,
      genieName: this.customer.text,
    };
    this.orderService
      .swapGenie(genieModel)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result) => {
        if (result?.data) {
          this.obj.apiCalled = true;
          this.emitCloseEvent.emit(this.obj);
          this._alertService.success('Genie Changed Successfully!');
        }
      });
  }
}
