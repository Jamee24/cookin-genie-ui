import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { Observable, Subscription, zip } from 'rxjs';
import { LocalStorageService, Cart, OverlayService, HomeService, OverlayType, AddToCartItem, getFormattedGenieName, SharedService, CartService, TRACK_DESK, SessionStorageService } from '@cookingenie/utility';
import { getCart, selectCart, selectCartLoaded } from '@cookingenie/data-store';
import { CartActionEvent } from '@cookingenie/card';
import { CookieService } from 'ngx-cookie-service';
import { LayoutLogic } from '../../class/layout.logic';

interface OwnerRez {
  rez_date: string
  rez_diff: string
  rez_lat: string
  rez_long: string
}
@Component({
  selector: 'cg-layout',
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.scss'],
})
export class LayoutComponent implements OnInit, OnDestroy {

  cart: Cart | null = null;
  showCart$!: Observable<boolean>;
  cartTitle!: string;
  cartImage!: string;
  cartGenieId!: string;
  cartItems!: number;
  cartValue!: number;
  cartShowMenu!: boolean;
  public isInIframe = false;
  public userAgent = '';
  sub$ = new Subscription();
  private readonly layoutLogic: LayoutLogic;

  constructor(
    private readonly store$: Store,
    private readonly router: Router,
    private readonly localStorageService: LocalStorageService,
    private readonly sessionStorageService: SessionStorageService,
    private readonly overlayService: OverlayService,
    private readonly cookieService: CookieService,
    private readonly homeService: HomeService,
    private readonly sharedService: SharedService,
    private readonly activatedRoute: ActivatedRoute,
    private readonly cartService: CartService,
  ) {
    this.layoutLogic = new LayoutLogic();
  }

  ngOnInit(): void {
    this.userAgent = navigator.userAgent;
    this.sharedService.getDetectIframe$.subscribe(res => this.isInIframe = res);
    this.sub$.add(
      this.store$.select(selectCartLoaded).subscribe({
        next: isLoaded => {
          if (!isLoaded) {
            const cartId = this.localStorageService.getDataWithoutEncrypt('cartId') as string || '';
            this.store$.dispatch(getCart({ cartId }));
          }
        }
      })
    );
    this.sub$.add(
      this.store$.select(selectCart).subscribe({
        next: cart => {
          if (cart) {
            this.setFloatingCartDetails(cart);
          } else {
            this.resetFloatingCart();
          }
          this.cart = cart;
        }
      })
    );
    this.createHubSpotUser();

    this.activatedRoute.queryParams.subscribe((params) => {
      if (params?.['rez_date'] && params?.['rez_diff'] && params?.['rez_lat'] && params?.['rez_long']) {
        console.log('params', params, zip);
        const props: OwnerRez = {
          rez_date: params['rez_date'],
          rez_diff: params['rez_diff'],
          rez_lat: params['rez_lat'],
          rez_long: params['rez_long']
        };
        this.layoutLogic.setOwnerRezData(props);
      }
      if (params?.['linkId'] && params?.['sourceId'] && params?.['tenantId']) {
        this.generateTrackDeskClick(params['linkId'], params['sourceId']);
      }
    });
  }

  setFloatingCartDetails(cart: Cart) {
    this.cartValue = cart.totalAmount;
    if (cart.basketDetails.length) {
      this.cartImage = cart.imagePath;
      this.cartItems = cart.basketDetails.length + cart.basketGiftDetailModel.length;
      this.cartShowMenu = true;
      this.cartTitle = cart.genieName || cart.genieAliasName;
      this.cartGenieId = cart.genieId;
    } else if (cart.comboItemList.length) {
      this.cartImage = cart.imagePath;
      this.cartItems = cart.comboItemList.length + cart.basketGiftDetailModel.length;
      this.cartShowMenu = true;
      this.cartTitle = cart.genieName;
      this.cartGenieId = cart.genieId;
    } else if (cart.basketGiftDetailModel.length) {
      this.cartItems = cart.basketGiftDetailModel.length
      this.cartShowMenu = false;
      this.cartTitle = 'Gift Card';
      this.cartImage = cart.imagePath ?? cart.basketGiftDetailModel[0].imagePath ?? '';
    } else {
      this.cartItems = 0;
      this.cartShowMenu = false;
    }
  }

  handleCartAction(ev: CartActionEvent): void {
    if (ev.action === 'menu') {
      this.router.navigate(['/genie', getFormattedGenieName(this.cartTitle), this.cartGenieId]);
    } else if (ev.action === 'checkout') {
      if (this.cartTitle != 'Gift Card' && (!this.cart?.availablityDate || !this.cart.fromTime || !this.cart.toTime)) {
        this.overlayService.setOverlay({ type: OverlayType.TAKE_CART_SLOT, data: { item: {} as AddToCartItem, cart: this.cart, fromChefDetail: true }, });
      } else {
        this.router.navigate(['/checkout']);
      }
    }
  }

  resetFloatingCart(): void {
    this.cartGenieId = '';
    this.cartImage = '';
    this.cartItems = 0;
    this.cartShowMenu = false;
    this.cartTitle = '';
    this.cartValue = 0;
  }

  createHubSpotUser() {
    const dataParams = this.cookieService.get("dataParams") ? JSON.parse(this.cookieService.get("dataParams")) : null;
    if (dataParams) {
      const model = {
        utmMedium: dataParams.utm_medium,
        campaignName: dataParams.utm_campaign,
        email: dataParams.email,
        googleAdClickId: dataParams.gclid,
        utmSource: dataParams.utm_source,
        keyword: dataParams.hsa_kw
      };
      this.sub$.add(
        this.homeService.CreateHubSpotUser(model).subscribe(() => {
          // EMPTY
        })
      )
    }
  }

  async generateTrackDeskClick(linkId: string, sourceId: string): Promise<void> {
    const ipInfo = await this.getIPInfo();
    const payload = {
      linkId: linkId,
      sourceId: sourceId,
      ipAddress: ipInfo.ip,
      userAgent: this.userAgent,
      countryCode: ipInfo.country
    }
    this.sub$.add(
      this.homeService.CreateTrackdeskClick(payload).subscribe(result => {
        if (result?.data) {
          const saveObj = {
            linkId: linkId,
            sourceId: sourceId,
            clickid: result.data
          }
          this.cookieService.set(TRACK_DESK, JSON.stringify(saveObj));
        }
      })
    )
  }

  async getIPInfo(): Promise<any> {
    return new Promise((resolve, reject) => {
      this.cartService.getIpInfo().subscribe({
        next: (response) => resolve(response),
        error: (err) => reject(new Error(err))
      })
    });
  }

  ngOnDestroy(): void {
    this.sub$.unsubscribe();
  }
}
