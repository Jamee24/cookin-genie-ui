import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ButtonModule } from '@cookingenie/button';

@Component({
  selector: 'cg-gift-hero',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    ButtonModule
  ],
  templateUrl: './gift-hero.component.html'
})
export class GiftHeroComponent {}
