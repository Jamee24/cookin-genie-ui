import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { debounceTime } from 'rxjs/internal/operators/debounceTime';
import { distinctUntilChanged } from 'rxjs/internal/operators/distinctUntilChanged';
import { Subject } from 'rxjs/internal/Subject';
import { IBulkUpdate } from '../../model/bulk-update';
import { MenuService } from '../../services/menu.service';

@Component({
  selector: 'app-bulk-update-modal',
  templateUrl: './bulk-update-modal.component.html',
  styleUrls: ['./bulk-update-modal.component.scss'],
})
export class BulkUpdateModalComponent implements OnInit {
  @Output() emitCloseEvent = new EventEmitter();
  @Input() items: any;
  public obj = { apiCalled: true, isClose: false };
  public bulkUpdateModel = {} as IBulkUpdate;
  public discountValueUpdate = new Subject();
  public isDisabled = true;

  constructor(
    private menuService: MenuService,
    private alertService: ToastrService
  ) {
    this.bulkUpdateModel.fluctuation = 0;
    this.bulkUpdateModel.discountType = 1;
    this.bulkUpdateModel.price4 = false;
    this.bulkUpdateModel.price8 = false;
    this.bulkUpdateModel.discountValue = null;
  }

  ngOnInit(): void {
    this.discountValueUpdate
      .pipe(debounceTime(1500), distinctUntilChanged())
      .subscribe((value: any) => {
        this.items.forEach((x) => {
          if (this.bulkUpdateModel.price4) {
            this.update4PortionPrice(
              x,
              value,
              this.bulkUpdateModel.fluctuation,
              this.bulkUpdateModel.discountType
            );
          }
          if (this.bulkUpdateModel.price8) {
            this.update8PortionPrice(
              x,
              value,
              this.bulkUpdateModel.fluctuation,
              this.bulkUpdateModel.discountType
            );
          }
        });
        if (
          value > 0 &&
          (this.bulkUpdateModel.price4 || this.bulkUpdateModel.price8)
        ) {
          this.isDisabled = false;
        } else {
          this.isDisabled = true;
        }
      });
  }

  closeComponent(): void {
    this.emitCloseEvent.emit(this.obj);
  }

  removeItem(item, index): void {
    item.isSelected = false;
    setTimeout(() => {
      this.items.splice(index, 1);
      if (this.items.length === 0) {
        this.closeComponent();
      }
    }, 100);
  }

  discountValueChange(value): void {
    this.discountValueUpdate.next(value);
  }

  onDiscountTypeChange(): void {
    if (
      this.bulkUpdateModel.discountType == 2 &&
      this.bulkUpdateModel.discountValue > 100
    ) {
      this.bulkUpdateModel.discountValue = 100;
    }
    this.onInputTypeChange();
  }

  onInputTypeChange() {
    if (this.bulkUpdateModel.discountValue) {
      this.items.forEach((x) => {
        if (this.bulkUpdateModel.price4) {
          this.update4PortionPrice(
            x,
            this.bulkUpdateModel.discountValue,
            this.bulkUpdateModel.fluctuation,
            this.bulkUpdateModel.discountType
          );
        }
        if (this.bulkUpdateModel.price8) {
          this.update8PortionPrice(
            x,
            this.bulkUpdateModel.discountValue,
            this.bulkUpdateModel.fluctuation,
            this.bulkUpdateModel.discountType
          );
        }
      });
    }
    if (!this.bulkUpdateModel.price4) {
      this.items.forEach((x) => {
        x.updatePortion4 = x.archivePortion4;
      });
    }
    if (!this.bulkUpdateModel.price8) {
      this.items.forEach((x) => {
        x.updatePortion8 = x.archivePortion8;
      });
    }

    if (
      this.bulkUpdateModel.discountValue > 0 &&
      (this.bulkUpdateModel.price4 || this.bulkUpdateModel.price8)
    ) {
      this.isDisabled = false;
    } else {
      this.isDisabled = true;
    }
  }

  update4PortionPrice(item, value, fluctuationType, discountType): void {
    if (fluctuationType == 0) {
      if (discountType == 1) {
        item.updatePortion4 =
          item.archivePortion4 > 0
            ? Number(Number(item.archivePortion4) - Number(value))
            : 0;
      }
      if (discountType == 2) {
        const percentValue = (value / 100) * item.archivePortion4;
        item.updatePortion4 =
          item.archivePortion4 > 0
            ? Number(Number(item.archivePortion4) - Number(percentValue))
            : 0;
      }
    }
    if (fluctuationType == 1) {
      if (discountType == 1) {
        item.updatePortion4 =
          item.archivePortion4 > 0
            ? Number(Number(item.archivePortion4) + Number(value))
            : 0;
      }
      if (discountType == 2) {
        const percentValue = (value / 100) * item.archivePortion4;
        item.updatePortion4 =
          item.archivePortion4 > 0
            ? Number(Number(item.archivePortion4) + Number(percentValue))
            : 0;
      }
    }
  }

  update8PortionPrice(item, value, fluctuationType, discountType): void {
    if (fluctuationType == 0) {
      if (discountType == 1) {
        item.updatePortion8 =
          item.archivePortion8 > 0
            ? Number(Number(item.archivePortion8) - Number(value))
            : 0;
      }
      if (discountType == 2) {
        const percentValue = (value / 100) * item.archivePortion8;
        item.updatePortion8 =
          item.archivePortion8 > 0
            ? Number(Number(item.archivePortion8) - Number(percentValue))
            : 0;
      }
    }
    if (fluctuationType == 1) {
      if (discountType == 1) {
        item.updatePortion8 =
          item.archivePortion8 > 0
            ? Number(Number(item.archivePortion8) + Number(value))
            : 0;
      }
      if (discountType == 2) {
        const percentValue = (value / 100) * item.archivePortion8;
        item.updatePortion8 =
          item.archivePortion8 > 0
            ? Number(Number(item.archivePortion8) + Number(percentValue))
            : 0;
      }
    }
  }

  onChangePriceSubmit(): void {
    let payloadModel = [];
    this.items.forEach((x) => {
      let payloadObj = {
        dishId: x.dishId,
        archivePortion4: x.archivePortion4,
        archivePortion8: x.archivePortion8,
        updatePortion4:
          Number(x.updatePortion4) <= 0
            ? x.archivePortion4
            : Number(x.updatePortion4),
        updatePortion8:
          Number(x.updatePortion8) <= 0
            ? x.archivePortion8
            : Number(x.updatePortion8),
      };
      payloadModel.push(payloadObj);
    });
    this.menuService.updateBulkPrice(payloadModel).subscribe((result) => {
      this.alertService.success('Price updated successfully.');
      this.closeComponent();
    });
  }
}
