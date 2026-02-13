import { AfterViewInit, Component, Inject, Input, OnDestroy, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { timer } from 'rxjs';
import {
  trigger,
  transition,
  useAnimation,
  style,
  animation,
  animate
} from "@angular/animations";
import { SlideAnimation, FadeInAnimation, SlideLeftToRightAnimation } from '@cookingenie/utility'

const fadeIn = animation([
  style({ opacity: 0 }), // start state
  animate('300ms', style({ opacity: 1 }))
]);

const fadeOut = animation([
  animate('300ms', style({ opacity: 0 }))
]);

@Component({
  selector: 'cg-chef-banner',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './chef-banner.component.html',
  styleUrls: ['./chef-banner.component.scss'],
  animations: [SlideAnimation, FadeInAnimation, SlideLeftToRightAnimation,
    trigger("carouselAnimation", [
      transition("void => *", [useAnimation(fadeIn, { params: { time: '500ms' } })]),
      transition("* => void", [useAnimation(fadeOut, { params: { time: '500ms' } })]),
    ])
  ]
})
export class ChefBannerComponent implements AfterViewInit, OnDestroy {
  @Input() set sliderImageList(list: string[]) {
    this.sliderList = [...list];
  };
  public sliderList: string[] = [];
  public activeSlideIndex = 0;
  autoSlideInterval: any;

  constructor(
    @Inject(PLATFORM_ID) private platformId: object,
  ) { }

  ngAfterViewInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.startAutoSlide()
    }
  }

  changeImages(): void {
    const next = this.activeSlideIndex + 1;
    this.activeSlideIndex = next === this.sliderList.length ? 0 : next;
  }

  startAutoSlide() {
    this.autoSlideInterval = setInterval(() => {
      this.changeImages();
    }, 5000);
  }

  stopAutoSlide() {
    if (this.autoSlideInterval) {
      clearInterval(this.autoSlideInterval);
    }
  }

  ngOnDestroy(): void {
      this.stopAutoSlide();
  }
}
