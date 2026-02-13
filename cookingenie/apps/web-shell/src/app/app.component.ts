/* eslint-disable @typescript-eslint/no-explicit-any */
import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Component, Inject, OnInit, AfterViewInit, ViewChild, PLATFORM_ID, Renderer2, OnDestroy } from '@angular/core';
import { ActivatedRoute, NavigationEnd, NavigationStart, Router } from '@angular/router';
import { GetProfile, initSearchWithSession, selectUserData, setDeviceInfo, updateUserIdInFilters } from '@cookingenie/data-store';
import { DialogComponent } from '@cookingenie/dialog';
import { IdleUserService, MetaService, SessionStorageService, SharedService, TitleService, TokenService, ZoomInAnimation } from '@cookingenie/utility';
import { environment as env } from '@env/environment';
import { Store, select } from '@ngrx/store';
import { SpinnerService } from '@cookingenie/ui/spinner';
import { filter, map, mergeMap, Subject } from 'rxjs';
import { NIL as NIL_UUID } from 'uuid';
import { DeviceDetectorService } from 'ngx-device-detector';
import { Meta } from '@angular/platform-browser';
import { CookieService } from 'ngx-cookie-service';
import { differenceInMinutes} from 'date-fns';

@Component({
  selector: 'cg-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  animations: [ZoomInAnimation]
})
export class AppComponent implements OnInit, AfterViewInit, OnDestroy {

  @ViewChild('ExitSuveryTemplateRef') ExitSuveryTemplateRef!: DialogComponent;
  public showSpinner = false;
  public showExitSurvey = false;
  private hideDiscountPopup = false;
  private timeOutDelay = 1000;
  private onDestroy$ = new Subject();
  private today = new Date();
  private exitPopupTime = 2;

  constructor(
    private router: Router,
    private store: Store,
    @Inject(DOCUMENT) private document: Document,
    @Inject(PLATFORM_ID) private platformId: object,
    private sessionStorageService: SessionStorageService,
    private spinnerService: SpinnerService,
    private renderer: Renderer2,
    private activatedRoute: ActivatedRoute,
    private titleService: TitleService,
    private deviceDetector: DeviceDetectorService,
    private _renderer2: Renderer2,
    private tokenService: TokenService,
    private sharedService: SharedService,
    private meta: Meta,
    private metaService: MetaService,
    private cookieService: CookieService,
    private idleUserService: IdleUserService,
  ) {
    this.idleUserService.setStartTimeOut = 10000;
  }

  ngOnInit(): void {
    this.setDefaultOGImageMeta();
    this.detectIframe();
    this.store.dispatch(initSearchWithSession({ storage: this.sessionStorageService }));
    this.getLoggedInUserDetail();
    this.router.events.subscribe((event: any) => {
      if (!(event instanceof NavigationEnd)) {
        return;
      }
      if (isPlatformBrowser(this.platformId))
        window.scroll({
          top: 0,
          left: 0,
          behavior: 'smooth'
        });
    });

    this.spinnerService.getSpinerState()
      .subscribe(res => {
        this.showSpinner = res;
      });

    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map(() => this.activatedRoute),
      map((route) => {
        while (route.firstChild) route = route.firstChild;
        return route;
      }),
      filter((route) => route.outlet === 'primary'),
      mergeMap((route) => route.data)
    ).subscribe((event) => {
      if (event && event['title']) {
        this.titleService.updateTitle(event['title']);
      }
      if (event && event['metaDescription']) {
        this.titleService.updateDescription(event['metaDescription']);
      } else {
        this.titleService.updateDescription('CookinGenie');
      }
    });


    this.store.dispatch(setDeviceInfo({
      deviceInfo: {
        browser: this.deviceDetector.browser,
        device: this.getDeviceType(),
        ipAddress: ''
      }
    }));

    this.store.pipe(select(selectUserData)).subscribe(res => {
      if (res) {
        this.hideDiscountPopup = res.orderCount > 0;
      }
    });

    this.router.events.subscribe(event => {
      if (event instanceof NavigationStart) {
        this.removeCanonical();
      }
    });

    this.idleStateCheck();
  }

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      const loader = this.renderer.selectRootElement('#appPreLoader');
      if (loader.style.display != "none") loader.style.display = "none";
    }
    if (isPlatformBrowser(this.platformId)) {
      this.appLeavingEvent();
    }
  }

  idleStateCheck(): void {
    this.idleUserService.userInactive.subscribe(isIdle => {
      if (isIdle) {
        const diffInMinutes = differenceInMinutes(new Date(), new Date(this.today));
        if (!this.hideDiscountPopup && diffInMinutes > this.exitPopupTime) {
          const popupKey = this.cookieService.get('popup-key');
          if (!popupKey) {
            this.cookieService.set('popup-key', 'cookingenie-survery');
            this.openExitSuveryModal();
          }
        }
      }
    });
  }

  setDefaultOGImageMeta(): void {
    this.meta.updateTag({ property: 'og:image', content: `${env.webUrl}/assets/images/brand/cookingenie_logo.jpg` });
  }

  removeCanonical(): void {
    this.metaService.removeCanonicals();
  }

  detectIframe() {
    if (isPlatformBrowser(this.platformId)) {
      if (window.self !== window.top) {
        this.sharedService.setIframe(true);
      } else {
        this.sharedService.setIframe(false);
      }
    }
  }

  // tawkScript() {
  //   if (env.production && env.type === 'prod') {
  //     const script = this._renderer2.createElement('script');
  //     script.type = `text/javascript`;
  //     script.text = `
  //   var Tawk_API = Tawk_API || {}, Tawk_LoadStart = new Date();
  //   (function () {
  //     var s1 = document.createElement("script"), s0 = document.getElementsByTagName("script")[0];
  //     s1.async = true;
  //     s1.src = 'https://embed.tawk.to/626946d37b967b11798cc938/1g1ljpb3e';
  //     s1.charset = 'UTF-8';
  //     s1.setAttribute('crossorigin', '*');
  //     s0.parentNode.insertBefore(s1, s0);
  //   })()`;
  //     this._renderer2.appendChild(this.document.body, script);
  //   }
  // }

  appLeavingEvent(): void {
    let timeOut: any;
    this.document.addEventListener("mouseleave", event => {
      timeOut = setTimeout(() => {
        const isLeaving = event.clientY <= 0 || event.clientX <= 0 || (event.clientX >= window.innerWidth || event.clientY >= window.innerHeight);
        if (isLeaving && !this.hideDiscountPopup) {
          const popupKey = this.cookieService.get('popup-key');
          const diffInMinutes = differenceInMinutes(new Date(), new Date(this.today));
          if (!popupKey && diffInMinutes > this.exitPopupTime) {
            this.cookieService.set('popup-key', 'cookingenie-survery');
            // this.sessionStorageService.saveDataWithoutEncrypt('popup-key', 'cookingenie-survery');
            this.openExitSuveryModal();
          }
        }
      }, this.timeOutDelay);
    });
    this.document.addEventListener("mouseenter", () => {
      clearTimeout(timeOut)
    })
  }

  getLoggedInUserDetail(): void {
    if (this.tokenService.exists()) {
      const details = this.tokenService.getLoggedInDetail();
      let currentUserId = NIL_UUID;
      if (details) {
        const data = JSON.parse(details);
        currentUserId = data.userId;
      }
      this.store.dispatch(updateUserIdInFilters({ userId: currentUserId }));
      this.store.dispatch(GetProfile({ params: currentUserId }));
    }
  }

  getDeviceType(): string {
    if (this.deviceDetector.isMobile()) {
      return 'Mobile';
    } else if (this.deviceDetector.isTablet()) {
      return 'Tablet';
    } else {
      return 'Desktop';
    }
  }

  openExitSuveryModal(): void {
    this.ExitSuveryTemplateRef.openModal();
    setTimeout(() => {
      this.showExitSurvey = true;
    }, 500);
  }

  closeExitSurveryModal(): void {
    this.ExitSuveryTemplateRef.closeModal()
    this.showExitSurvey = false;
  }

  ngOnDestroy(): void {
    this.onDestroy$.next(true);
    this.onDestroy$.complete();
  }
}
