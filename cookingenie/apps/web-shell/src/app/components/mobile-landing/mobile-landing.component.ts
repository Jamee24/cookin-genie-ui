import { Component, OnDestroy, OnInit } from '@angular/core';
import { Platform, PlatformModule } from '@angular/cdk/platform';
import { ButtonModule } from '@cookingenie/button';
import { MetaService } from '@cookingenie/utility';
import { CommonModule } from '@angular/common';
import { Subscription, interval } from 'rxjs';

@Component({
  selector: 'cg-mobile-landing',
  standalone: true,
  imports: [
    PlatformModule,
    ButtonModule,
    CommonModule
  ],
  templateUrl: './mobile-landing.component.html',
  styleUrls: ['./mobile-landing.component.scss'],
})
export class MobileLandingComponent implements OnInit, OnDestroy {

  slideIndex = 0;
  public items = [
    'Welcome to CookinGenie Book a chef',
    'A personal chef in your back pocket',
    'We shop, cook and clean; so, you can chill',
  ]
  private interval$!: Subscription;

  constructor(
    private platform: Platform,
    private metaService: MetaService,
  ) { }

  ngOnInit(): void {
    this.metaService.createCanonicalURLManully();
  }

  // ngAfterViewInit(): void {
  //   this.startSlideShow();
  // }

  startSlideShow() {
    // this.slideInterval = setInterval(() => {
    //   this.nextSlide();
    // }, 3000);
    this.interval$ = interval(5000)
      .subscribe(() => this.nextSlide());
  }

  nextSlide() {
    this.slideIndex = (this.slideIndex + 1) % this.items.length;
  }

  goToAppStore(): void {
    if (this.platform.IOS && this.platform.isBrowser) {
      window.open('https://apps.apple.com/in/app/cookingenie-book-a-chef/id1661757689', '_blank');
    } else if (this.platform.ANDROID && this.platform.isBrowser) {
      window.open('https://play.google.com/store/apps/details?id=com.app.cookingenie_user', '_blank');
    }
  }

  goToFlutterWebApp(path: string) {
    if (!this.platform.isBrowser) {
      return;
    }

    const host = location.host;
    if (host.startsWith('dev') || host.startsWith('localhost')) {
      window.location.href = `https://m-dev.cookingenie.com/${path}`;
    } else if (host.startsWith('qa')) {
      window.location.href = `https://m-qa.cookingenie.com/${path}`;
    } else if (host.startsWith('stage')) {
      window.location.href = `https://m-stage.cookingenie.com/${path}`;
    } else {
      window.location.href = `https://m.cookingenie.com/${path}`;
    }
  }

  ngOnDestroy(): void {
    if (this.interval$) {
      this.interval$.unsubscribe();
    }
    // clearInterval(this.slideInterval);
  }
}
