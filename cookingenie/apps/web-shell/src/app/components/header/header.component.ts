import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { AfterViewInit, Inject, PLATFORM_ID } from '@angular/core';
/* eslint-disable @typescript-eslint/no-explicit-any */
import { Component, HostListener, NgZone, OnInit, Renderer2 } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { LogOut, isUserLoading, selectUserData } from '@cookingenie/data-store';
import { SearchService } from '@cookingenie/search';
import { ToastrService } from '@cookingenie/toastr';
import { AuthService, ChatService, SharedService, SignalHubService, SlideLeftToRightAnimation, SlideUpDownAnimation, TokenService, lsCartId, lsGuid, lsgiftexp } from '@cookingenie/utility';
import { Store, select } from '@ngrx/store';
import { Subject, filter, map, startWith, takeUntil } from 'rxjs';
import { environment as env } from '@env/environment';

@Component({
  selector: 'cg-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  animations: [SlideLeftToRightAnimation, SlideUpDownAnimation]
})
export class HeaderComponent implements OnInit, AfterViewInit {

  // @ViewChild('searchContainer') searchContainer!: ElementRef;
  // @ViewChild('searchContainerCompact') searchContainerCompact!: ElementRef;

  public hasHideSearch = false;
  public hasHideHeaderCart = false;
  public pageRoute = '';
  public isSearchOverlayVisible = false;
  public userData$: any;
  public showNavigation = false;
  public showUserDropdown = false;
  public userImage: string | ArrayBuffer | null = './assets/images/default/profile.png';
  public defaultImage: string | ArrayBuffer | null = './assets/images/default/profile.png';
  public chatUnreadCount = 0;
  public showNewExploreChef = false;
  private ngUnsubscribe$ = new Subject();

  constructor(
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private renderer: Renderer2,
    private searchService: SearchService,
    private store$: Store,
    private ngZone: NgZone,
    private tokenService: TokenService,
    private authService: AuthService,
    private alertService: ToastrService,
    private _hubServices: SignalHubService,
    private chatService: ChatService,
    private sharedService: SharedService,
    @Inject(PLATFORM_ID) private platformId: object,
    @Inject(DOCUMENT) private document: Document,
  ) {
    this.showNewExploreChef = env.features.showNewExploreChef;
  }

  ngOnInit(): void {
    this.router.events.pipe(startWith(new NavigationEnd(0, '/', '/')),
      filter(event => event instanceof NavigationEnd),
      map(() => {
        let child = this.activatedRoute.firstChild;
        while (child) {
          if (child.firstChild) {
            child = child.firstChild;
          } else if (child?.snapshot?.data) {
            return child.snapshot.data;
          } else {
            return null;
          }
        }
        return null;
      })
    ).subscribe((data: any) => {
      this.closeAideNavigation();
      this.closeSearch();
      this.hasHideSearch = false;
      this.hasHideHeaderCart = false;
      this.pageRoute = '';
      if (data && data['hasHideSearch']) {
        this.hasHideSearch = data.hasHideSearch;
      }
      if (data && data['pageRoute']) {
        this.pageRoute = data.pageRoute;
      }
      if (data && data['hideHeaderCart']) {
        this.hasHideHeaderCart = data.hideHeaderCart
      }
    });

    this.searchService.getShowSearch().subscribe(() => {
      this.isSearchOverlayVisible = true;
    });
    this.searchService.getCloseSearch().subscribe(() => {
      this.isSearchOverlayVisible = false;
    });
    this.ngZone.run(() => {
      this.handleResizedEvents(true);
    });

    this._hubServices.getResponse()
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe(res => {
        this.getCustomerRecentChatList();
      });

    this.store$.select(isUserLoading).subscribe((res) => {
      // empty
    });
    this.store$.select(selectUserData).subscribe((res) => {
      if (res) {
        this.userData$ = res;
        this.userImage = res.filePath
          ? res.filePath
          : './assets/images/default/profile.png';
      } else {
        this.userImage = this.defaultImage;
      }
    });
  }

  ngAfterViewInit(): void {
    if (this.tokenService.getLoggedInExists()) {
      this._hubServices.setupSignalR();
      this.getCustomerRecentChatList();
    }

    this._hubServices.getChatObjectData().pipe(takeUntil(this.ngUnsubscribe$)).subscribe(res => {
      if (res) {
        this.getCustomerRecentChatList();
      }
    })
  }

  get checkLoggedInExists(): boolean {
    return this.tokenService.getLoggedInExists();
  }

  getCustomerRecentChatList(): void {
    this.chatService.getCustomerRecentChatList()
      .pipe(takeUntil(this.ngUnsubscribe$))
      .subscribe(result => {
        if (result && result.data) {
          this.chatUnreadCount = result.data.unreadMessageGroupByOrder;
        }
      });
  }

  closeSearch(): void {
    this.isSearchOverlayVisible = false;
    this.searchService.setCloseSearch(true);
  }

  @HostListener('window:scroll', ['$event'])
  scrollHandler() {
    // if (this.isSearchOverlayVisible) {
    //   this.closeSearch();
    // }
    if (this.pageRoute === 'home') {
      const elem = this.document.getElementById('homeSearchContainer');
      const offsetTop = elem?.offsetTop ? elem?.offsetTop : 0;
      if (isPlatformBrowser(this.platformId)) {
        if (window.scrollY > offsetTop) {
          this.hasHideSearch = false;
        } else {
          this.hasHideSearch = true;
        }
      }
    }
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: any): void {
    this.handleResizedEvents(false);
  }

  handleResizedEvents(flag?: boolean): void {
    if (isPlatformBrowser(this.platformId)) {
      if (window.innerWidth <= 1199) {
        this.showNavigation = false;
      } else {
        this.showNavigation = true;
      }
    }
  }

  navigationToggle(): void {
    this.showNavigation = !this.showNavigation;
  }

  closeAideNavigation(): void {
    if (isPlatformBrowser(this.platformId))
      if (window.innerWidth <= 1199) {
        this.showNavigation = false;
      }
  }

  toggleSettingDropdown(): void {
    this.showUserDropdown = !this.showUserDropdown
  }
  onSettingDropdownClose(isAuth?: boolean): void {
    if (isAuth) {
      this.authService.redirectUrl = this.router.url;
    }
    this.showUserDropdown = false;
  }

  logout(): void {
    this.store$.dispatch(LogOut());
    this.onSettingDropdownClose();
    this.userData$ = null;
    this.userImage = this.defaultImage;
    // sessionStorage.removeItem(lsgiftexp);
    // localStorage.removeItem(lsGuid);
    // localStorage.removeItem(lsCartId);
    // localStorage.removeItem('globalId');
    // sessionStorage.removeItem('order-redirct');
    // localStorage.removeItem('hasApp');
    // this.authService.logout().subscribe(result => {
    //   this.tokenService.setExpiry();
    //   this.alertService.success('Logout successfully.');
    //   // Sentry.configureScope(scope => scope.setUser(null));
    //   this.router.navigate(['/']);
    // });
  }

}
