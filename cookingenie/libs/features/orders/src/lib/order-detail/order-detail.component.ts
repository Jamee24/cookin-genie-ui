import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AddressType, EMPTY_GUID, OrderService } from '../../../../../utility/src';
import { takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';

@Component({
  selector: 'cg-order-detail',
  templateUrl: './order-detail.component.html',
  styleUrls: ['./order-detail.component.scss'],
})
export class OrderDetailComponent {

  public orderId = EMPTY_GUID;
  public orderDetail: any;
  public dietaryCollection = [];
  public portionList:any[] = [];
  public maxPortion = 0;
  public combodDetail = '';
  private ngUnsubscribe$ = new Subject();

  constructor(private activatedRoute: ActivatedRoute,
    private orderService: OrderService) {
    this.activatedRoute.params.pipe(takeUntil(this.ngUnsubscribe$)).subscribe((params: any) => {
      if (params && params['id']) {
        this.orderId = params['id'];
        this.getOrderDetail();
      }
    });
  }

  getOrderDetail(): void {
    this.orderService.getOrderDetail(this.orderId)?.subscribe((result: any) => {
      if (result?.data) {
        this.orderDetail = result?.data;
        this.dietaryCollection = result?.data.dietaryRestrictionCollection;
        this.orderDetail.itemCount = this.orderDetail.itemList.length + this.orderDetail.giftItemList.length;
        if (this.orderDetail.comboItemList) {
          this.orderDetail.itemCount += this.orderDetail.comboItemList.length;
        }
        for (const i of this.orderDetail.itemList) {
          this.portionList.push(i.portion);
        }
        for (const i of this.orderDetail.comboItemList) {
          this.portionList.push(i.portionSize);
        }
        const maxNumberOfPortions: number = Math.max(...this.portionList);
        this.maxPortion = maxNumberOfPortions;
        const addressType = this.orderDetail.customerAddressWithoutHtmlTag ? this.orderDetail.customerAddressWithoutHtmlTag.split('-')[0] : '';
        this.orderDetail.icon = this.icon(addressType as string);
        this.orderDetail.addressWithoutType = this.removePrefix(this.orderDetail.customerAddressWithoutHtmlTag);
      }
    })
  }

  removePrefix(str: string): string {
    const parts = str.split('-');
    if (parts.length > 1) {
      // Join all parts except the first one with '-'
      return parts.slice(1).join('-').trim();
    }
    return str;
  }

  icon(addressType: string): string {
    let iconName = 'other-location-filled';
    if (!addressType) {
      return iconName;
    }
    const addressTypeWithoutSpaces = addressType.trim();
    switch(addressTypeWithoutSpaces) {
      case AddressType.HOME:
        iconName = 'home-filled';
        break;
      case AddressType.OFFICE:
        iconName = 'building-office-filled';
        break;
      case AddressType.OTHER:
        iconName = 'other-location-filled';
        break;
      case AddressType.RENTAL:
        iconName = 'rental-filled';
        break;
      case AddressType.FRIENDS_FAMILY:
        iconName = 'friends-family-filled';
        break;
    }
    return iconName;
  }
}
