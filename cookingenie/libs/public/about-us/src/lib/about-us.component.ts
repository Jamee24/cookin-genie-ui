import { CommonModule } from '@angular/common';
import { Component, ElementRef, Input, OnInit, Renderer2, ViewChild } from '@angular/core';
import { ChefSpecialCardComponent, IconCardComponent } from '@cookingenie/card';
import { IconsComponent } from '@cookingenie/icons';
import { Meta, Title } from '@angular/platform-browser';
import { MetaService } from '@cookingenie/utility';
import { ButtonModule } from '@cookingenie/button';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'cg-about-us',
  standalone: true,
  imports: [
    CommonModule,
    IconCardComponent,
    ChefSpecialCardComponent,
    IconsComponent,
    ButtonModule,
    RouterModule
  ],
  templateUrl: './about-us.component.html',
  styleUrls: ['./about-us.component.scss'],
})
export class AboutUsComponent implements OnInit {
  public data = [
    {
      iconName: 'i-shield',
      title: 'Food safety and hygiene',
      content:
        'CookinGenie prioritizes safety!</br> Chef are ServSafe certified and </br>follow CDC & FDA guidelines.',
    },
    {
      iconName: 'i-calendar',
      title: 'Convenience',
      content:
        'Save time on shopping, cooking, </br>and cleaning!',
    },
    {
      iconName: 'i-chef-hat',
      title: 'Diverse chefs',
      content:
        'Chefs for all budgets and cuisines offering a world-class cooking experience.',
    },
    {
      iconName: 'i-dietary',
      title: 'Dietary needs',
      content:
        "Work with your chef to co-create a menu that fully takes care of all your guests’ special needs, within your budget.",
    },
    {
      iconName: 'i-customer-support',
      title: 'Customer support',
      content: "Contact Us 24/7 via email, phone </br>or chat."
    },
    {
      iconName: 'i-payment',
      title: 'Secured payment',
      content:
        'Your payment is only released to the </br>chef after your booking is complete.',
    },
    {
      iconName: 'i-refund',
      title: 'Cancellations and refunds',
      content:
        'You can cancel and receive a full refund up till 7 days before your order date.',
    },
  ];

  aboutUsData = [
    {
      title: 'Sabah Drabu',
      hashtags: ['CEO & Co-Founder', 'Foodie'],
      image: 'sabah_drabu.png'
    },
    {
      title: 'George Zappas',
      hashtags: ['Executive chef', 'Flavour wizard', 'Culinary maestro'],
      image: 'george.png'
    }
  ];

  @Input() isLoaded = true;
  @Input() size: 'sm' | 'lg' = 'lg';
  @ViewChild('cardContainer') cardContainer!: ElementRef<HTMLDivElement>;

  currentPage = 0;
  containerWidth = 1;
  maxWidth = 0;

  constructor(
    private renderer: Renderer2,
    private title: Title,
    private meta: Meta,
    private metaService: MetaService,
  ) { }

  ngOnInit(): void {
    this.containerWidth = this.size === 'sm' ? 756 : 1500;
    this.setTitleAndMeta();
  }

  setTitleAndMeta(): void {
    this.title.setTitle("About Us | CookinGenie - Personal Chefs Near you");
    const description: HTMLMetaElement | null = this.meta.getTag('name="description"');
    if (description) { this.meta.removeTagElement(description) };
    this.meta.addTag({
      name: 'description',
      content: "Discover the story behind CookingGenie, our mission, and how we bring delicious, home-cooked meals to your doorstep. Learn more about our journey and values!"
    });
    this.metaService.createCanonicalURL();
    this.metaService.createAlternativeCanonicalURL();
  }

  nextChangePage(direction: 'prev' | 'next'): void {
    this.renderer.setStyle(this.cardContainer.nativeElement, 'transform', `translateX(-100%)`);
    setTimeout(() => {
      this.renderer.setStyle(this.cardContainer.nativeElement, 'opacity', '0');
      this.renderer.setStyle(this.cardContainer.nativeElement, 'transform', `translateX(100%)`);
      if (direction === 'prev') {
        this.currentPage -= 1;
      } else {
        this.currentPage += 1;
      }
      setTimeout(() => {
        this.renderer.setStyle(this.cardContainer.nativeElement, 'opacity', '1');
        this.renderer.setStyle(this.cardContainer.nativeElement, 'transform', `translateX(-0%)`);
      }, 200);
    }, 200);
  }

  preChangePage(direction: 'prev' | 'next'): void {
    if (direction === 'prev') {
      this.currentPage--;
    } else {
      this.currentPage++;
    }
    this.renderer.setStyle(this.cardContainer.nativeElement, 'transform', `translateX(100%)`);
    setTimeout(() => {
      this.renderer.setStyle(this.cardContainer.nativeElement, 'opacity', '0');
      this.renderer.setStyle(this.cardContainer.nativeElement, 'transform', `translateX(-100%)`);
    }, 200);
    setTimeout(() => {
      this.renderer.setStyle(this.cardContainer.nativeElement, 'opacity', '1');
      this.renderer.setStyle(this.cardContainer.nativeElement, 'transform', `translateX(0%)`);
    }, 500);
  }
}
