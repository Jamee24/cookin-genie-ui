import { Component, Inject, OnDestroy, OnInit, PLATFORM_ID, Renderer2 } from '@angular/core';
import { CommonModule, DOCUMENT, isPlatformBrowser } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { Subscription, finalize } from 'rxjs';

import { AddressType, LocalStorageService, OrderService, SharedService, TRACK_DESK, lsCoupon } from '@cookingenie/utility';
import { OrderDetailCardComponent } from '@cookingenie/card';
import { SkeletonLoaderComponent } from '@cookingenie/skeleton-loader';
import { ButtonModule } from '@cookingenie/button';
import { CookieService } from 'ngx-cookie-service';
import { Store } from '@ngrx/store';
import { clearSearch } from '@cookingenie/data-store';
import { IconsComponent } from '@cookingenie/icons';
import { environment as env } from '@env/environment';

@Component({
  selector: 'cg-thank-you',
  standalone: true,
  templateUrl: './thank-you.component.html',
  styleUrls: ['./thank-you.component.scss'],
  imports: [
    CommonModule,
    OrderDetailCardComponent,
    SkeletonLoaderComponent,
    ButtonModule,
    RouterModule,
    IconsComponent
  ]
})
export class ThankYouComponent implements OnInit, OnDestroy {
  orderId = '';
  order: any;
  isOrderLoaded = false;
  isAlaCarteOrComboOrder = false;
  customerFirstName = '';
  public isInIframe = false;
  sub$ = new Subscription();

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private orderService: OrderService,
    private localStorageService: LocalStorageService,
    private cookieService: CookieService,
    private store$: Store,
    private sharedService: SharedService,
    private _renderer2: Renderer2,
    @Inject(DOCUMENT) private document: Document,
    @Inject(PLATFORM_ID) private platformId: object,
  ) { }

  ngOnInit(): void {
    this.sharedService.getDetectIframe$.subscribe(res => this.isInIframe = res);
    this.localStorageService.removeData("HubspotUserCreated");
    this.cookieService.delete(TRACK_DESK);
    this.cookieService.delete(lsCoupon, '/');
    this.sub$.add(
      this.route.paramMap.subscribe({
        next: paramsMap => {
          this.orderId = paramsMap.get('orderId') || '';
          if (this.orderId) {
            this.getOrderDetails(this.orderId);
          }
        }
      })
    );
  }

  // initTrackDesk(amount: number, customerId: string) {
  //   if (env.production && env.type === 'prod') {
  //     const amountValue = amount ? amount : 0;
  //     const script = this._renderer2.createElement('script');
  //     script.type = `text/javascript`;
  //     script.text = `
  //       (function(t,d,k){(t[k]=t[k]||[]).push(d);t[d]=t[d]||t[k].f||function(){(t[d].q=t[d].q||[]).push(arguments)}})(window,"trackdesk","TrackdeskObject");
  //       trackdesk('cookingenie', 'conversion', {
  //         conversionType: 'sale',
  //         amount: ${amountValue},
  //         customerId: ${customerId},
  //       });
  //     `;
  //     this._renderer2.appendChild(this.document.body, script);
  //   }
  // }

  getOrderDetails(orderId: string): void {
    this.sub$.add(
      this.orderService.getOrderDetail(orderId)
        .pipe(
          finalize(() => this.isOrderLoaded = true)
        )
        .subscribe({
          next: res => {
            if (res?.data) {
              this.order = res.data;
              const addressType = this.order.customerAddressWithoutHtmlTag ? this.order.customerAddressWithoutHtmlTag.split('-')[0] : '';
              this.order.icon = this.icon(addressType as string);
              this.order.addressWithoutType = this.removePrefix(this.order.customerAddressWithoutHtmlTag);
              this.customerFirstName = String(this.order.customerName).split(' ')[0];
              if (this.order.itemList?.length || this.order.comboItemList?.length || this.order.mealPrepItemList?.length) {
                this.isAlaCarteOrComboOrder = true;
              }
              if (!this.isInIframe) {
                this.store$.dispatch(clearSearch({ isHomePage: false }));
              }
              // if (isPlatformBrowser(this.platformId)) {
              //   this.initTrackDesk(res.data.cardPayment, res.data.customerId);
              // }
            }
          }
        })
    );
  }

  chatWithGenie(): void {
    const url = `chat?oId=${this.orderId}&csId=${this.order.chatSessionId}&sId=${this.order.orderStatusId}`;
    this.router.navigateByUrl(url);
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
    switch (addressTypeWithoutSpaces) {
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

  goToKitchen(): void {
    this.router.navigate(['user/address/update', this.order.addressId], { queryParams: { step: 2 } });
  }

  ngOnDestroy(): void {
    this.sub$.unsubscribe();
  }
}
