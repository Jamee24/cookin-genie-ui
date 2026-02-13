import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { ContactUsCardComponent } from '@cookingenie/card';
import { CheckboxComponent } from '@cookingenie/forms';
import { IconsComponent } from '@cookingenie/icons';
import { MetaService } from '@cookingenie/utility';

@Component({
  selector: 'cg-safety',
  standalone: true,
  imports: [ CommonModule, ContactUsCardComponent, CheckboxComponent, IconsComponent],
  templateUrl: './safety.component.html',
  styleUrls: ['./safety.component.scss'],
})
export class SafetyComponent implements OnInit {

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
    this.title.setTitle("Policies & Safety Guidelines | CookinGenie");
    const description: HTMLMetaElement | null = this.meta.getTag('name="description"');
    if (description) { this.meta.removeTagElement(description) };
    this.meta.addTag({
      name: 'description',
      content: "We follow CDC & FDA guidelines to keep your family safe. Book your chef now and elevate dining experience without any worry."
    });
    this.metaService.createCanonicalURL();
    this.metaService.createAlternativeCanonicalURL();
  }
}
