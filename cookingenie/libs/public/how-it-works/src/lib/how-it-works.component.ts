import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonModule } from '@cookingenie/button';
import { MetaService } from '@cookingenie/utility';
import { Meta, Title } from '@angular/platform-browser';
import { RouterModule } from '@angular/router';
import { environment as env } from '@env/environment';

@Component({
  selector: 'cg-how-it-works',
  standalone: true,
  imports: [CommonModule, ButtonModule, RouterModule],
  templateUrl: './how-it-works.component.html',
  styleUrls: ['./how-it-works.component.scss'],
})
export class HowItWorksComponent implements OnInit {

  public wpUrl = env.wordpressBlogUrl;

  constructor(
    private title: Title,
    private meta: Meta,
    private metaService: MetaService,
  ) {
  }

  ngOnInit(): void {
    this.setTitleAndMeta();
  }

  setTitleAndMeta(): void {
    this.title.setTitle("How CookinGenie Works | We Shop, Cook & Clean");
    const description: HTMLMetaElement | null = this.meta.getTag('name="description"');
    if (description) { this.meta.removeTagElement(description) };
    this.meta.addTag({
      name: 'description',
      content: "Here is everything you need to know about hiring a personal chef from CookinGenie and how we work."
    });
    this.metaService.createCanonicalURL();
    this.metaService.createAlternativeCanonicalURL();
  }
}
