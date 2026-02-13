import { EMPTY_GUID, ITip, NumericDirective, OrderService, SessionStorageService } from '@cookingenie/utility';
import { Component, EventEmitter, Input, OnChanges, OnDestroy, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TagClickEvent, ToggleTagComponent } from '@cookingenie/tag';
import { Subject, debounceTime, distinctUntilChanged, takeUntil } from 'rxjs';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from '@cookingenie/button';
import { IconsComponent } from '@cookingenie/icons';
import { DialogComponent, UiDialogModule } from '@cookingenie/dialog';
import { NgxMaskDirective, provideNgxMask } from 'ngx-mask';

@Component({
  selector: 'cg-tip-form',
  standalone: true,
  imports: [CommonModule, ToggleTagComponent, ButtonModule, IconsComponent, UiDialogModule, FormsModule, NumericDirective, NgxMaskDirective],
  providers: [
    provideNgxMask(),
  ],
  templateUrl: './tip-form.component.html',
  styleUrls: ['./tip-form.component.scss'],
})
export class TipFormComponent implements OnInit, OnChanges, OnDestroy {

  @ViewChild('DeleteConfirmationModal') DeleteConfirmationModal!: DialogComponent;
  @Output() emitTipValue = new EventEmitter<number>();
  @Output() emitConfirmDelete = new EventEmitter<boolean>();
  @Input() orderAmount = 0;
  @Input() tipId = '';
  @Input() tipValue = 0;
  @Input() showTipDeleteOption = false;
  @Input() orderDetail: any = null;
  @Input() tipAmount = 0;
  public tipCollection: ITip[] = [];
  public otherTipValue = '';
  public selectedTipValue = 0;
  public decimalAccept = 2;
  public tipModel = { amount: 0, tipValue: 0 };
  public onModelChangeSubject = new Subject<string>();
  private ngUnsubscribe$ = new Subject();

  constructor(
    private orderService: OrderService,
  ) {
  }

  ngOnInit(): void {
    this.getTipConfiguration();
    this.onModelChangeSubject.pipe(distinctUntilChanged(), debounceTime(400), takeUntil(this.ngUnsubscribe$)).subscribe((val: string) => {
      this.onChangeOtherTipValue(val);
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes) {
      // if (this.tipId) {
      //   this.tipCollection.map(x => x.isSelected = x.price === this.tipValue);
      // }
    }
  }

  getTipConfiguration() {
    this.orderService.getTipConfiguration()
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe(result => {
        if (result) {
          const tip: ITip[] = result.data;
          if (this.tipValue) {
            const index = tip.findIndex((x: any) => x.price == this.tipValue);
            if (index == -1) {
              this.otherTipValue = this.tipValue.toString();
              this.tipCollection = tip;
            } else {
              // tip.map(x => x.isSelected = x.id === this.tipId);
              tip.map(x => x.isSelected = x.price === this.tipValue);
              this.tipCollection = tip;
            }
          } else {
            // tip.map(x => x.isSelected = x.id === this.tipId);
            tip.map(x => x.isSelected = x.price === this.tipValue);
            this.tipCollection = tip;
          }

        }
      })
  }

  onToggleTip(val: TagClickEvent): void {
    const found = this.tipCollection.find(x => x.id === val.id && x.isSelected);
    this.tipCollection.forEach(ts => {
      ts.isSelected = found ? false : ts.id === val.id;
    });
    this.otherTipValue = '';
    const selectedTipValue = this.tipCollection.find(x => x.isSelected);
    this.emitTipValue.emit(selectedTipValue ? selectedTipValue.price : 0);
  }

  onChangeOtherTipValue(val: any) {
    this.tipCollection.forEach(ts => {
      ts.isSelected = false;
    });
    setTimeout(() => {
      if (Number(val) > 0) {
        // this.otherTipValue = val;
        this.selectedTipValue = val;
      } else {
        this.otherTipValue = '';
        this.selectedTipValue = 0;
      }
      this.emitTipValue.emit(this.otherTipValue ? Number(this.otherTipValue) : 0);
    }, 200);
  }

  onSubmit(): void {
    if (this.otherTipValue && Number(this.otherTipValue) > 0) {
      this.getCalculateTip(Number(this.otherTipValue));
    } else {
      const found = this.tipCollection.find(x => x.isSelected === true);
      if (found) {
        this.getCalculateTip(found.price);
      }
    }
  }

  getCalculateTip(value: number): void {
    this.tipModel.tipValue = value;
    this.tipModel.amount = Number(((this.orderAmount * value) / 100).toFixed(2));
  }

  onConfirmDelete(): void {
    this.emitConfirmDelete.emit(true);
  }

  onTipChange(value: string): void {
    this.onModelChangeSubject.next(value)
    // this.onChangeOtherTipValue(value);
  }

  ngOnDestroy() {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }
}
