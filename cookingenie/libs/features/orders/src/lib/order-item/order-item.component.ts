import { Component, EventEmitter, Input, OnDestroy, Output, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { DialogComponent } from '@cookingenie/dialog';
import { Cart, IOrderListItem, OrderService, MediaService, OrderStatusType, SessionStorageService } from '@cookingenie/utility';
import { differenceInHours } from 'date-fns';
import { Subject, takeUntil } from 'rxjs';
import { SpinnerService } from '@cookingenie/ui/spinner';
import { ToastrService } from '@cookingenie/toastr';

@Component({
  selector: 'cg-order-item',
  templateUrl: './order-item.component.html',
  styleUrls: ['./order-item.component.scss'],
})
export class OrderItemComponent implements OnDestroy {

  @ViewChild('DeleteConfirmationModal') DeleteConfirmationModal!: DialogComponent;
  @Output() emitReload = new EventEmitter<boolean>();
  @Output() emitReorder = new EventEmitter<IOrderListItem>();
  @Input() data = {} as IOrderListItem;
  @Input() customerId = '';
  @Input() index = 0;
  @Input() cartData: Cart | null = null;
  public showActionDropdown = false;
  public orderStatusType = OrderStatusType;
  public orderId = '';
  public hasGiftCard = false;
  public isSwapGenie = false;
  public isOverrideCart = false;
  public message = '';
  public orderItemData: IOrderListItem | null = null;
  private ngUnsubscribe$ = new Subject();

  constructor(
    private router: Router,
    private sessionStorageService: SessionStorageService,
    private orderService: OrderService,
    private spinnerService: SpinnerService,
    private mediaService: MediaService,
    private alertService: ToastrService
  ) { }

  toggleActionDropdown(): void {
    this.showActionDropdown = !this.showActionDropdown;
  }

  actionDropdownClose(): void {
    this.showActionDropdown = false;
  }

  checkOrderEditEvent(item: IOrderListItem): boolean {
    if (item) {
      const hours = differenceInHours(new Date(item.toTime), new Date());
      if (hours >= 24) {
        return true;
      } else {
        return false;
      }
    } else {
      return false;
    }
  }

  rescheduleOrder(item: IOrderListItem): void {
    this.sessionStorageService.saveData('order_stored_data', JSON.stringify(item));
    this.router.navigate(['/order/reschedule', item.orderId])
  }

  onModifyDish(item: IOrderListItem): void {
    this.router.navigate(['/order/modify', item.orderId])
  }

  onUpdateTip(item: IOrderListItem): void {
    this.sessionStorageService.saveData('order_stored_data', JSON.stringify(item))
    this.router.navigate(['/order/tip', item.orderId]);
  }

  updateServiceExperience(item: IOrderListItem): void {
    this.sessionStorageService.saveData('order_stored_data', JSON.stringify(item))
    this.router.navigate(['/order/experience', item.orderId]);
  }

  onReviewOrder(item: IOrderListItem): void {
    this.sessionStorageService.saveData('order_stored_data', JSON.stringify(item))
    this.router.navigate(['/order/review', item.orderId]);
  }

  onCancelOrder(item: IOrderListItem): void {
    this.DeleteConfirmationModal.openModal();
    this.orderId = item.orderId;
    this.hasGiftCard = item.giftItemCount > 0 ? true: false;
  }

  onConfirmCancelOrder(): void {
    this.orderService.cancelOrder(this.orderId, this.customerId)
    .pipe(takeUntil(this.ngUnsubscribe$))
    .subscribe(res => {
      if(!res.data){
        this.alertService.error('You can not cancel this order as your payment source card is expired. Please contact to CookinGenie support.');
      }
      this.emitReload.emit(true);
      this.DeleteConfirmationModal.closeModal();
    })
  }

  chatWithGenie(data: IOrderListItem): void {
    if (data.chatSessionId) {
      this.router.navigate(['/chat'], { queryParams: { oId: data.orderId, csId: data.chatSessionId, sId: data.orderStatusId } });
    }
  }

  onReorder(data: IOrderListItem): void {
    this.emitReorder.emit(data);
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

  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }

}
