import { AfterViewInit, Component, OnInit } from '@angular/core';
import { HomeService } from './services/home.service';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { Subject, filter, map, startWith, takeUntil } from 'rxjs';
import { CouponService, FlyerService, LocalStorageService, MetaService, SharedService, TokenService, lsGuid } from '@cookingenie/utility';

@Component({
  selector: 'cg-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent implements OnInit {

  public exploreCuisines = [];
  private ngUnsubscribe$ = new Subject<void>();

  constructor(
    private homeService: HomeService,
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private localStorageService: LocalStorageService,
    private flyerService: FlyerService,
    private couponService: CouponService,
    private tokenService: TokenService,
    private metaService: MetaService,
  ) { }

  ngOnInit(): void {
    this.activatedRoute.params
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe((urlParams: any) => {
        if (urlParams['coupon']) {
          this.validateCouponCode(urlParams['coupon']);
          const qp = this.activatedRoute.snapshot.queryParams['redirectTo'];
          if (qp) {
            this.router.navigate([qp, 'chef']);
          }
        }
        if (urlParams['code']) {
          this.tokenService.setReferralCode(urlParams['code']);
          this.router.navigate(['/auth/register']);
        }
      });

    this.router.events.pipe(startWith(new NavigationEnd(0, '/', '/')),
      filter(event => event instanceof NavigationEnd),
      map(() => this.router)
    ).subscribe((event) => {
      if (event.url === '/flyer1') {
        this.flyerService.insertFlyer('flyer1')
          .pipe(takeUntil(this.ngUnsubscribe$))
          .subscribe(() => {
            //empty
          });
        if (this.localStorageService.getDataWithoutEncrypt('mkt_src') === null) {
          this.localStorageService.saveDataWithoutEncrypt('mkt_src', 'flyer1');
        }
        this.router.navigate(['']);
      }
    });

    this.metaService.createCanonicalURL();
    this.metaService.createAlternativeCanonicalURL();
  }

  getCuisines(): void {
    const payload = {
      page: 1,
      perPage: 100,
      name: ""
    }
    this.homeService.GetCuisinesList(payload).subscribe(res => {
      if (res) {
        this.exploreCuisines = res.data;
      }
    });
  }

  validateCouponCode(couponCode: string): void {
    const param = {
      CouponCode: couponCode,
      CustomerId: null
    };
    this.couponService.validateAnomynousCouponCode(param)
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe(result => {
        if (result) {
          if (result != null) {
            const obj = {
              Id: result.id,
              ApplicableRuleType: result.applicationRuleType,
              Code: couponCode,
              DiscountType: result.discountType,
              DiscountValue: result.discountValue,
              MinOrderValue: result.minOrderValue
            };
            this.tokenService.setCoupon(obj);
            const qp = this.activatedRoute.snapshot.queryParams['redirectTo'];
            if (!qp) {
              this.router.navigate(['']);
            }
          }
        }
      })
  }


}
