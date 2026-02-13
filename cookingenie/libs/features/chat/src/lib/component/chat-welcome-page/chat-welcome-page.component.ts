import { Component, OnDestroy, OnInit } from '@angular/core';
import { selectUserData } from '@cookingenie/data-store';
import { EncryptKey, SharedService, TokenService } from '@cookingenie/utility';
import { Store, select } from '@ngrx/store';
import { Subject, takeUntil } from 'rxjs';
@Component({
  selector: 'cg-chat-welcome-page',
  templateUrl: './chat-welcome-page.component.html',
  styleUrls: ['./chat-welcome-page.component.scss'],
})
export class ChatWelcomePageComponent implements OnInit, OnDestroy {
  private encryptKey = EncryptKey;
  public userImage = './assets/images/default/profile.png';
  public userData: any = null;
  private ngUnsubscribe$ = new Subject();

  constructor(
    private tokenService: TokenService,
    private sharedService: SharedService,
    private store$: Store,
  ) {

  }

  ngOnInit(): void {
    // if (this.tokenService.exists()) {
    //   const data = JSON.parse(this.tokenService.getLoggedInDetail());
    //   if (this.tokenService.GetUserAvatar() === null) {
    //     this.userImage = './assets/images/default/profile.png';
    //   } else {
    //     this.userImage = this.tokenService.GetUserAvatar();
    //   }
    // }

    this.store$.pipe(select(selectUserData), takeUntil(this.ngUnsubscribe$))
      .subscribe(res => {
        if (res) {
          this.userData = res;
          this.userImage = res.filePath ? res.filePath : './assets/images/default/profile.png';
        } else {
          this.userImage = './assets/images/default/profile.png';
        }
      });
  }

  // ngAfterViewInit(): void {
  //   setTimeout(() => {
  //     if (this.tokenService.exists()) {
  //       this.getUserDetail();
  //     }
  //   }, 0);
  // }

  // getUserDetail() {
  //   this.sharedService
  //     .getUserInfoData()
  //     .pipe(takeUntil(this.ngUnsubscribe$))
  //     .subscribe((res: any) => {
  //       if (res) {
  //         this.userData = res;
  //       }
  //     });
  // }

  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }
}
