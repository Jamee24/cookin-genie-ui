import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

import { Subscription, finalize } from 'rxjs';

import { CartItemType, MetaService } from '@cookingenie/utility';
import { GiftCardComponent } from '@cookingenie/card';
import { SkeletonLoaderComponent } from '@cookingenie/skeleton-loader';

import { GiftCardService } from '../gift-card.service';
import { GiftCardPayload, GiftCategory } from '../gift-card.model';
import { Title, Meta } from '@angular/platform-browser';
import { ButtonModule } from '@cookingenie/button';
import { IconsComponent } from '@cookingenie/icons';

@Component({
  selector: 'cg-gift-card-details',
  standalone: true,
  imports: [CommonModule, GiftCardComponent, SkeletonLoaderComponent, ButtonModule, IconsComponent, RouterModule],
  templateUrl: './gift-card-details.component.html',
})
export class GiftCardDetailsComponent implements OnInit {

  giftCategory: GiftCategory[] = [];
  isLoaded = false;
  sub$ = new Subscription();

  constructor(
    private router: Router,
    private giftcardService: GiftCardService,
    private title: Title,
    private meta: Meta,
    private metaService: MetaService,
  ) { }

  ngOnInit() {
    this.getGiftCards({
      giftType: CartItemType.Gift,
      orderBy: ''
    });
    this.setTitleAndMeta();
  }

  setTitleAndMeta(): void {
    this.title.setTitle("Gift Cards at CookinGenie | The Perfect Personal Chef Experience");
    const description: HTMLMetaElement | null = this.meta.getTag('name="description"');
    if (description) { this.meta.removeTagElement(description) };
    this.meta.addTag({
      name: 'description',
      content: "CookinGenie has a wide selection of gift cards for special occasions. Gift the perfect dining experience with healthy home-cooked meals to your friends, family, and coworkers."
    });
    this.metaService.createCanonicalURL();
    this.metaService.createAlternativeCanonicalURL();
  }

  convertToSlug(text: string): string {
    return text
      .toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/[^a-z0-9-]/g, '')
      .replace(/-+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  btnGiftPurchase(categoryName: string, GiftId: string) {
    const slugURL = this.convertToSlug(categoryName);
    const purchaseUrl = `/gift-experience/${slugURL}/${GiftId}`;
    this.router.navigate([purchaseUrl]);
  }

  private getGiftCards(payload: GiftCardPayload): void {
    this.sub$.add(
      this.giftcardService.getGiftCards(payload)
        .pipe(finalize(() => this.isLoaded = true))
        .subscribe({
          next: categories => {
            this.giftCategory = categories;
          }, error: (error) => {
            console.error('Error:', error);
          }
        })
    );
  }
}
