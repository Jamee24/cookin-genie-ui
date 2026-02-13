import {
  Component,
  EventEmitter,
  OnInit,
  Output,
  Input,
  OnDestroy,
} from '@angular/core';
import {
  ICouponEditModel,
  ICreateGenieApplicableEditModel,
  ICreateItemApplicableEditModel,
} from '../../models/ICoupon';
import { Guid } from 'guid-typescript';
import * as moment from 'moment';
import { CouponService } from '@cookingenie/utility';
import { concat, Observable, of, Subject } from 'rxjs';
import {
  catchError,
  debounceTime,
  distinctUntilChanged,
  map,
  switchMap,
  takeUntil,
  tap,
} from 'rxjs/operators';
import {
  DiscountTypes,
  ApplicationRuleType,
} from '@cookingenie/utility';
import { ToastrService } from 'ngx-toastr';
import { DatePipe } from '@angular/common';
import { getDate } from 'date-fns/fp';

@Component({
  selector: 'app-add-coupon',
  templateUrl: './add-coupon.component.html',
  styleUrls: ['./add-coupon.component.scss'],
})
export class AddCouponComponent implements OnInit, OnDestroy {
  @Output() emitCloseEvent = new EventEmitter();
  @Input() couponEditId: any = '';
  @Input() couponDetail: any;
  public obj = { apiCalled: false, isClose: false };
  public couponEditModel = {} as ICouponEditModel;
  public isEnableList = false;
  public enableListType = 1;
  public toolTips = '';
  public placeholder = '';
  public couponCode = 'CG' + Math.floor(10000000 + Math.random() * 90000000);
  public discountType = 1;
  public defaultDiscountType = DiscountTypes;
  public defaultApplicableRuleType = ApplicationRuleType;
  public couponAppList = [];
  public applicableDropDownListValue = [];

  public selectedGenies: any = null;
  public genies$: Observable<any>;
  public genieInput$ = new Subject<string>();
  public loading = false;

  public genieInputValue: string;
  public dishInputValue: string;
  public geniesCollection = [];
  public dishesCollection = [];
  public ngUnsubscribe = new Subject();
  config = {
    isAnimated: true,
    showWeekNumbers: false,
    containerClass: 'theme-dark-blue',
    dateInputFormat: 'MM-DD-YYYY',
    selectFromOtherMonth: true,
  };
  public minDate: Date;
  public minDateSecond: Date;
  public maxDefaultDate: Date;
  public isValidDishes = false;
  public isValidGenies = false;
  public decimalAccept = 0;

  constructor(
    public datepipe: DatePipe,
    private couponService: CouponService,
    private alertService: ToastrService
  ) {
    this.minDate = new Date();
    this.maxDefaultDate = new Date();

    this.maxDefaultDate.setDate(this.maxDefaultDate.getDate() + 30);
  }

  ngOnInit(): void {
    this.couponEditModel.createGenieApplicableCoupleCommand =
      {} as Array<ICreateGenieApplicableEditModel>;
    this.couponEditModel.createItemApplicableCoupleCommand =
      {} as Array<ICreateItemApplicableEditModel>;
    this.bindCouponEditMode();
    if (
      this.couponEditId != '' &&
      this.couponDetail.applicationRuleType !=
        this.defaultApplicableRuleType[0].id
    ) {
      this.getCouponApplicableList();
    } else {
      this.couponEditModel.createGenieApplicableCoupleCommand = [];
      this.couponEditModel.createItemApplicableCoupleCommand = [];
    }
  }
  getCouponApplicableList(): void {
    const param = {
      Id: this.couponEditId,
      ApplicableRuleType: this.couponDetail.applicationRuleType,
    };
    this.couponService.getCouponApplicableList(param).subscribe((result) => {
      if (this.couponDetail.applicationRuleType == 2) {
        this.appendGenieName();
      }
      if (this.couponDetail.applicationRuleType == 2) {
        this.couponEditModel.createItemApplicableCoupleCommand = result;
        this.couponEditModel.createGenieApplicableCoupleCommand = [];
      } else {
        this.couponEditModel.createGenieApplicableCoupleCommand = result;
        this.couponEditModel.createItemApplicableCoupleCommand = [];
      }

      if (
        this.couponEditModel.createGenieApplicableCoupleCommand.length > 0 &&
        this.couponEditModel.applicationRuleType == 3
      ) {
        this.toolTips =
          'Selected Genies(' +
          this.couponEditModel.createGenieApplicableCoupleCommand.length +
          ')';
      } else if (
        this.couponEditModel.createItemApplicableCoupleCommand.length > 0 &&
        this.couponEditModel.applicationRuleType == 2
      ) {
        this.toolTips =
          'Selected Dishes(' +
          this.couponEditModel.createItemApplicableCoupleCommand.length +
          ')';
      }
      if (
        this.couponEditModel.createGenieApplicableCoupleCommand.length == 0 &&
        this.couponEditModel.applicationRuleType == 3
      ) {
        this.toolTips = 'Select Genies';
      }
      if (
        this.couponEditModel.createItemApplicableCoupleCommand.length == 0 &&
        this.couponEditModel.applicationRuleType == 2
      ) {
        this.toolTips = 'Select Dishes';
      }
    });
  }
  selectApplicableFromDropdown(event, item) {
    if (this.couponEditModel.createGenieApplicableCoupleCommand === null) {
      this.couponEditModel.createGenieApplicableCoupleCommand = [];
    }
    if (this.couponEditModel.createItemApplicableCoupleCommand === null) {
      this.couponEditModel.createItemApplicableCoupleCommand = [];
    }
    if (event.target.checked) {
      if (this.couponEditModel.applicationRuleType == 2) {
        this.couponEditModel.createItemApplicableCoupleCommand.push(item);
      } else {
        this.couponEditModel.createGenieApplicableCoupleCommand.push(item);
      }
    } else {
      if (this.couponEditModel.applicationRuleType == 2) {
        var index =
          this.couponEditModel.createItemApplicableCoupleCommand.findIndex(
            (x) => item.value == x.value
          );
        this.couponEditModel.createItemApplicableCoupleCommand.splice(index, 1);
      } else {
        var index =
          this.couponEditModel.createGenieApplicableCoupleCommand.findIndex(
            (x) => item.value == x.value
          );
        this.couponEditModel.createGenieApplicableCoupleCommand.splice(
          index,
          1
        );
      }
    }
    if (
      this.couponEditModel.createGenieApplicableCoupleCommand.length > 0 &&
      this.couponEditModel.applicationRuleType == 3
    ) {
      this.toolTips =
        'Selected Genies(' +
        this.couponEditModel.createGenieApplicableCoupleCommand.length +
        ')';
    } else if (
      this.couponEditModel.createItemApplicableCoupleCommand.length > 0 &&
      this.couponEditModel.applicationRuleType == 2
    ) {
      this.toolTips =
        'Selected Dishes(' +
        this.couponEditModel.createItemApplicableCoupleCommand.length +
        ')';
    }
    if (
      this.couponEditModel.createGenieApplicableCoupleCommand.length == 0 &&
      this.couponEditModel.applicationRuleType == 3
    ) {
      this.toolTips = 'Select Genies';
    }
    if (
      this.couponEditModel.createItemApplicableCoupleCommand.length == 0 &&
      this.couponEditModel.applicationRuleType == 2
    ) {
      this.toolTips = 'Select Dishes';
    }
  }
  bindCouponEditMode() {
    this.couponEditModel.id =
      this.couponEditId == ''
        ? Guid.createEmpty().toString()
        : this.couponDetail.id;
    this.couponEditModel.code =
      this.couponEditId == ''
        ? 'CG' + Math.floor(10000000 + Math.random() * 90000000)
        : this.couponDetail.code;
    this.couponEditModel.discountType =
      this.couponEditId == ''
        ? this.defaultDiscountType[0].id
        : this.couponDetail.discountType;
    this.couponEditModel.discountValue =
      this.couponEditId == '' ? null : this.couponDetail.discountValue;
    this.couponEditModel.applicationRuleType =
      this.couponEditId == ''
        ? this.defaultApplicableRuleType[0].id
        : this.couponDetail.applicationRuleType;
    this.couponEditModel.minOrderValue =
      this.couponEditId == '' ? 25 : this.couponDetail.minOrderValue;
    this.couponEditModel.maxUseCount =
      this.couponEditId == '' ? null : this.couponDetail.maxUseCount;
    this.couponEditModel.maxUserCount =
      this.couponEditId == '' ? null : this.couponDetail.maxUserCount;
    this.couponEditModel.validFrom =
      this.couponEditId == ''
        ? this.minDate
        : moment(this.couponDetail.validFrom, 'YYYY-MM-DD').toDate();
    this.couponEditModel.validTill =
      this.couponEditId == ''
        ? this.maxDefaultDate
        : moment(this.couponDetail.validTill, 'YYYY-MM-DD').toDate();
    this.enableList(
      this.couponEditId == ''
        ? this.defaultApplicableRuleType[0].id
        : this.couponDetail.applicationRuleType
    );
    this.couponEditModel.isActive = true;
    this.couponEditModel.createdBy = 1;
    if (
      Date.parse(
        this.datepipe.transform(this.couponEditModel.validFrom, 'MM-dd-yyyy')
      ) > Date.parse(this.datepipe.transform(this.minDate, 'MM-dd-yyyy'))
    ) {
      this.minDate = new Date();
    } else {
      this.minDate = new Date(
        this.datepipe.transform(this.couponEditModel.validFrom, 'MM-dd-yyyy')
      );
    }
  }

  closeComponent(): void {
    this.emitCloseEvent.emit(this.obj);
  }

  handleDiscountType(type): void {
    this.discountType = type;
    this.decimalAccept = type == 1 ? 0 : 2;
    if (this.couponEditModel.discountValue) {
      this.couponEditModel.discountValue = Math.round(
        this.couponEditModel.discountValue
      );
    }
  }

  enableList(type): void {
    if (this.couponEditId == null) {
      this.applicableDropDownListValue = [];
      this.couponEditModel.createItemApplicableCoupleCommand = [];
      this.couponEditModel.createGenieApplicableCoupleCommand = [];
    }
    if (type === 1) {
      // this.applicableDropDownListValue = [];
      // this.couponEditModel.createApplicableCoupleCommand = [];
      this.isEnableList = false;
      this.enableListType = type;
    } else if (type === 2) {
      // this.applicableDropDownListValue = [];
      // this.couponEditModel.createApplicableCoupleCommand = [];

      this.bindApplicableDropDownList(type);
      this.isEnableList = true;
      this.enableListType = type;
      this.placeholder = 'Search Dishes';

      if (this.couponEditModel.createItemApplicableCoupleCommand.length > 0) {
        this.toolTips =
          'Selected Dishes(' +
          this.couponEditModel.createItemApplicableCoupleCommand.length +
          ')';
      } else {
        this.toolTips = 'Select Dishes';
      }
    } else if (type === 3) {
      this.bindApplicableDropDownList(type);
      this.isEnableList = true;
      this.enableListType = type;
      this.placeholder = 'Search Genies';

      if (this.couponEditModel.createGenieApplicableCoupleCommand.length > 0) {
        this.toolTips =
          'Selected Genies(' +
          this.couponEditModel.createGenieApplicableCoupleCommand.length +
          ')';
      } else {
        this.toolTips = 'Select Genies';
      }
    }
  }
  appendGenieName(): void {
    this.couponService.searchDishes().subscribe((result) => {
      this.applicableDropDownListValue = result;
      this.couponEditModel.createItemApplicableCoupleCommand.forEach((x) => {
        let index = this.applicableDropDownListValue.filter(
          (y) => y.value == x.value
        );
        if (index.length > 0) {
          x.genieName = index[0].genieName;
          index[0].isSelected = true;
          index[0].id = index[0].id;
        }
      });
    });
  }
  bindApplicableDropDownList(type): void {
    if (this.couponEditModel.createGenieApplicableCoupleCommand == null) {
      this.couponEditModel.createGenieApplicableCoupleCommand = [];
    }
    if (this.couponEditModel.createItemApplicableCoupleCommand == null) {
      this.couponEditModel.createItemApplicableCoupleCommand = [];
    }
    if (type === 2) {
      this.couponService.searchDishes().subscribe((result) => {
        this.applicableDropDownListValue = result?.data;
        this.applicableDropDownListValue.forEach((x) => {
          let index =
            this.couponEditModel.createItemApplicableCoupleCommand.filter(
              (y) => y.value == x.value && y.text == x.text
            );
          if (index.length > 0) {
            x.isSelected = true;
            x.id = index[0].id;
          }
        });
      });
    } else if (type === 3) {
      this.couponService.searchGenies().subscribe((result) => {
        this.applicableDropDownListValue = result?.data;
        this.applicableDropDownListValue.forEach((x) => {
          let index =
            this.couponEditModel.createGenieApplicableCoupleCommand.filter(
              (y) => y.value == x.value && y.text == x.text
            );
          if (index.length > 0) {
            x.isSelected = true;
            x.id = index[0].id;
          }
        });
      });
    }
  }

  // LOAD Genies
  private loadGenies() {
    this.genies$ = concat(
      of([]),
      this.genieInput$.pipe(
        debounceTime(500),
        distinctUntilChanged(),
        tap(() => (this.loading = true)),
        switchMap((term) =>
          this.couponService.searchGenie().pipe(
            map((res: any) => (res && res.data) || []),
            catchError(() => of([])),
            tap(() => (this.loading = false))
          )
        )
      )
    );
  }

  // tslint:disable-next-line: typedef
  submit() {
    // tslint:disable-next-line: max-line-length
    if (
      Date.parse(
        this.datepipe.transform(this.couponEditModel.validTill, 'MM-dd-yyyy')
      ) <
      Date.parse(
        this.datepipe.transform(this.couponEditModel.validFrom, 'MM-dd-yyyy')
      )
    ) {
      this.alertService.info(
        'Till date should be greater than ' +
          this.datepipe.transform(this.couponEditModel.validFrom, 'MM-dd-yyyy')
      );
      return true;
      // tslint:disable-next-line: max-line-length
    } else if (
      Date.parse(
        this.datepipe.transform(this.couponEditModel.validFrom, 'MM-dd-yyyy')
      ) >
      Date.parse(
        this.datepipe.transform(this.couponEditModel.validTill, 'MM-dd-yyyy')
      )
    ) {
      this.alertService.info(
        'Start date should be less than ' +
          this.datepipe.transform(this.couponEditModel.validTill, 'MM-dd-yyyy')
      );
      return true;
    } else {
      this.couponEditModel.validFrom = this.datepipe.transform(
        this.couponEditModel.validFrom,
        'MM-dd-yyyy'
      );
      this.couponEditModel.validTill = this.datepipe.transform(
        this.couponEditModel.validTill,
        'MM-dd-yyyy'
      );
      if (this.couponEditModel.applicationRuleType === 2) {
        this.couponEditModel.createGenieApplicableCoupleCommand = [];
      } else if (this.couponEditModel.applicationRuleType === 3) {
        this.couponEditModel.createItemApplicableCoupleCommand = [];
      }
      this.couponEditModel.discountValue = Number(
        this.couponEditModel.discountValue
      );
      this.couponService
        .saveCoupon(this.couponEditModel)
        .subscribe((result) => {
          if (this.couponEditId == '') {
            this.alertService.success('Coupon added successfully');
          } else {
            this.alertService.success('Coupon updated successfully');
          }
          this.obj.apiCalled = true;
          this.closeComponent();
        });
    }
  }

  cancel(): void {
    this.obj.apiCalled = false;
    this.closeComponent();
  }

  removeSelectedValue(item): void {
    this.applicableDropDownListValue.forEach((x) => {
      if (x.value == item.value) {
        x.isSelected = false;
        x.id = Guid.EMPTY;
      }
    });
    if (this.couponEditModel.applicationRuleType == 2) {
      var index =
        this.couponEditModel.createItemApplicableCoupleCommand.findIndex(
          (x) => item.value == x.value
        );
      this.couponEditModel.createItemApplicableCoupleCommand.splice(index, 1);
    } else {
      var index =
        this.couponEditModel.createGenieApplicableCoupleCommand.findIndex(
          (x) => item.value == x.value
        );
      this.couponEditModel.createGenieApplicableCoupleCommand.splice(index, 1);
    }

    if (
      this.couponEditModel.createGenieApplicableCoupleCommand.length > 0 &&
      this.couponEditModel.applicationRuleType == 3
    ) {
      this.toolTips =
        'Selected Genies(' +
        this.couponEditModel.createGenieApplicableCoupleCommand.length +
        ')';
    } else if (
      this.couponEditModel.createItemApplicableCoupleCommand.length > 0 &&
      this.couponEditModel.applicationRuleType == 2
    ) {
      this.toolTips =
        'Selected Dishes(' +
        this.couponEditModel.createItemApplicableCoupleCommand.length +
        ')';
    }
    if (
      this.couponEditModel.createGenieApplicableCoupleCommand.length == 0 &&
      this.couponEditModel.applicationRuleType == 3
    ) {
      this.toolTips = 'Select Genies';
    }
    if (
      this.couponEditModel.createItemApplicableCoupleCommand.length == 0 &&
      this.couponEditModel.applicationRuleType == 2
    ) {
      this.toolTips = 'Select Dishes';
    }
  }
  handler() {
    this.minDateSecond = new Date(this.couponEditModel.validFrom);
    this.minDateSecond.setDate(this.minDateSecond.getDate());
  }
  ngOnDestroy(): void {
    this.ngUnsubscribe.unsubscribe();
  }
}
