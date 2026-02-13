/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
} from '@angular/core';
import { OrderService, WindowRef } from '@cookingenie/utility';
import { Subject } from 'rxjs/internal/Subject';
import { takeUntil } from 'rxjs/internal/operators/takeUntil';
import { Guid } from 'guid-typescript';
import { Media, OrderViewSidebarService, FadeInAnimation } from '@cookingenie/utility';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { PopoverModule } from 'ngx-bootstrap/popover';
import { NgxMaskDirective, NgxMaskPipe, provideNgxMask } from 'ngx-mask';
@Component({
  selector: 'app-order-detail-view',
  standalone: true,
  imports: [CommonModule, PopoverModule, NgxMaskDirective, NgxMaskPipe],
  providers: [provideNgxMask()],
  templateUrl: './order-detail-view.component.html',
  styleUrls: ['./order-detail-view.component.scss'],
  animations: [FadeInAnimation],
})
export class OrderDetailViewComponent implements OnInit {
  @Input() orderNumber = 0;
  @Input() orderId = null;
  @Output() emitCloseEvent = new EventEmitter();
  thankyou: any;
  public customerId = null;
  orderData = null;
  public collapesSection = -1;
  public dietaryCollection = [];
  private ngUnsubscribe$ = new Subject<void>();
  public portionList = [];
  public maxPortion = 0;
  public serviceFeePercent!:number;

  constructor(
    private mediaService: Media,
    private orderViewSidebarService: OrderViewSidebarService,
    private router: Router,
    private orderService: OrderService
  ) {
    this.orderViewSidebarService.orderViewSubjectObs.subscribe((result) => {
      if (result) {
        this.orderId = result.orderId;
        this.customerId = result.customerId;
      }
    });
    // let model = {
    //   CustomerId: this.customerId,
    //   OrderId: this.orderId
    // }
  }

  ngOnInit() {
    this.serviceFeePercent=WindowRef.identity.serviceFeePercent;
    if (this.orderId && this.orderId != Guid.EMPTY) {
      this.orderService.getOrderView(this.orderId).subscribe((result) => {
        if (result?.data) {
          this.thankyou = result?.data;
          //this.getGenieImage();
          this.dietaryCollection = result?.data?.dietaryRestrictionCollection;
          for (const item of this.thankyou?.itemList) {
            this.portionList.push(item.portion);
          }
          for (const item of this.thankyou?.comboItemList) {
            this.portionList.push(item.portionSize);
          }
          const maxNumberOfPortions: number = Math.max(...this.portionList);
          this.maxPortion = maxNumberOfPortions;
        }
      });
    }
    if (this.orderNumber && this.orderNumber > 0) {
      this.orderService
        .getOrderDetailByOrderNumber(this.orderNumber)
        .pipe(takeUntil(this.ngUnsubscribe$))
        .subscribe((res) => {
          if (res) {
            this.thankyou = res?.data;
          }
        });
    }
  }
  //getGenieImage() {
  //  var model = {
  //    "contentId": this.thankyou.orderId,
  //    "contentPath": this.thankyou.imagePath
  //  }
  //  var finalModel = {
  //    "collection": [model]
  //  }
  //  this.mediaService.getFileUrl(finalModel).pipe(takeUntil(this.ngUnsubscribe$)).subscribe(x => {
  //    this.thankyou.imagePath = x?.data[0]?.renderViewPath;
  //  });
  //  this.thankyou.comboItemList.forEach(c => {
  //    var model = {
  //      "contentId": c.orderId,
  //      "contentPath": c.imagePath
  //    }
  //    var finalModel = {
  //      "collection": [model]
  //    }
  //    this.mediaService.getFileUrl(finalModel).pipe(takeUntil(this.ngUnsubscribe$)).subscribe(x => {
  //      c.imagePath = x?.data[0]?.renderViewPath;
  //    });

  //  })
  //}
  getSelectedDietaryItems(): any[] {
    return this.dietaryCollection?.filter((item) => item.isSelected);
  }

  customerProfile(customerId): void {
    this.toggleBar();
    this.router.navigate(['/Customerprofile', customerId]);
  }

  genieProfile(genieId): void {
    this.toggleBar();
    this.router.navigate(['/genie/profile/', genieId]);
  }

  toggleBar(): void {
    if (this.orderId && this.orderId != Guid.EMPTY) {
      this.orderViewSidebarService.toggleEditBar({
        customerId: null,
        orderId: null,
        flag: false,
      });
    } else {
      this.emitCloseEvent.emit(true);
    }
  }

  toggleCollapesible(index: number): void {
    this.collapesSection = this.collapesSection != index ? index : -1;
  }
}
