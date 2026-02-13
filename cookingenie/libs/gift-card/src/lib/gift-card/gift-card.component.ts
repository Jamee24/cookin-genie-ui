import { AfterViewInit, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GiftPopularComponent } from '../gift-popular/gift-popular.component';
import { GiftHeroComponent } from '../gift-hero/gift-hero.component';
import { GiftWorkComponent } from '../gift-work/gift-work.component';
import { GiftCardFAQComponent } from '../gift-card-FAQ/gift-card-faq.component';
import { Title, Meta } from '@angular/platform-browser';
import { MetaService } from '@cookingenie/utility';

@Component({
  selector: 'cg-gift-card',
  standalone: true,
  imports: [
    CommonModule,
    GiftHeroComponent,
    GiftPopularComponent,
    GiftWorkComponent,
    GiftCardFAQComponent,
  ],
  templateUrl: './gift-card.component.html',
})
export class GiftCardComponent implements AfterViewInit {

  constructor(
    private title: Title,
    private meta: Meta,
    private metaService: MetaService,
  ) { }

  ngAfterViewInit(): void {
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
}
