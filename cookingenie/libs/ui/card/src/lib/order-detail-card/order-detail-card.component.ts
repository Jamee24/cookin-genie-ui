/* eslint-disable @typescript-eslint/no-explicit-any */
import { ChangeDetectionStrategy, Component, Input, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconsComponent } from '@cookingenie/icons';
import { IDietary, MediaService, OrderService } from '@cookingenie/utility';
import { SpinnerService } from '@cookingenie/ui/spinner';
import { Subject, pipe, takeUntil } from 'rxjs';
import { Store } from '@ngrx/store';
import { selectUserData } from '@cookingenie/data-store';

@Component({
  selector: 'cg-order-detail-card',
  standalone: true,
  imports: [CommonModule, IconsComponent],
  templateUrl: './order-detail-card.component.html',
  styleUrls: ['./order-detail-card.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrderDetailCardComponent implements OnInit,OnDestroy {

  @Input() order: any | null = null;
  public serviceFeePercent=0;

  private ngUnsubscribe$ = new Subject();

  constructor(
    private orderService: OrderService,
    private spinnerService: SpinnerService,
    private mediaService: MediaService,
    private store:Store
  ) { }

  ngOnInit(): void {
    this.store.select(selectUserData).subscribe((res) => {
      if (res) {
        this.serviceFeePercent=Number(res.serviceFeePercent);
      }
    });
  }

  downloadOrderInvoice(id: string) {
    this.spinnerService.showSpinner();
    this.orderService.downloadOrderInvoice(id)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result: any) => {
        this.mediaService.downloadFile(result, "OrderInvoice.pdf");
        this.spinnerService.hideSpinner();
      });
  }

  openPdfTab(id: string): void {
    this.spinnerService.showSpinner();
    this.orderService.downloadGiftCertificate(id)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((result: any) => {
        this.mediaService.downloadFile(result, "GiftCertificate.pdf");
        this.spinnerService.hideSpinner();
      });
  }

  get hasDietaryRestriction(): boolean {
    const dietaryList: IDietary[] = this.order?.dietaryRestrictionCollection || [];
    return dietaryList.some(d => d.isSelected);
  }

  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }
}
