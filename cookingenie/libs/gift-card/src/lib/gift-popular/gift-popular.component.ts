import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { GiftCardComponent } from '@cookingenie/card';
import { GiftCardService } from '../gift-card.service';
import { PopularGiftCard, GiftCategory } from '../gift-card.model';
import { SkeletonLoaderComponent } from '@cookingenie/skeleton-loader';
import { ButtonModule } from '@cookingenie/button';

@Component({
  selector: 'cg-gift-popular',
  standalone: true,
  imports: [
    CommonModule,
    GiftCardComponent,
    SkeletonLoaderComponent,
    RouterModule,
    ButtonModule,
  ],
  templateUrl: './gift-popular.component.html',
})
export class GiftPopularComponent implements OnInit {
  popularGiftCards: PopularGiftCard[] = [];
  giftCategory: GiftCategory[] = [];
  isLoaded = false;
  giftPayload = {
    giftType: 2,
    orderBy: '',
  };
  constructor(
    private router: Router,
    private giftCardService: GiftCardService
  ) {}

  ngOnInit() {
    this.getPopularGiftCards();
  }

  giftExplore() {
    this.router.navigate(['gift-experience/all']);
  }

  convertToSlug(text: string): string {
    return text
      .toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/[^a-z0-9-]/g, '')
      .replace(/-+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  btnGiftPurchase(giftName: string, GiftId: string) {
    const slugURL = this.convertToSlug(giftName);
    const purchaseUrl = `gift-experience/${slugURL}/${GiftId}`;
    this.router.navigate([purchaseUrl]);
  }

  private getPopularGiftCards(): void {
    this.giftCardService.getPopularGiftCards().subscribe((giftCards) => {
      this.popularGiftCards = giftCards;
      this.isLoaded = true;
    });
  }
}


