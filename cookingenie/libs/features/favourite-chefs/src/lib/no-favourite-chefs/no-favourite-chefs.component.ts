import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconsComponent } from '@cookingenie/icons';
import { ButtonModule } from '@cookingenie/button';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'cg-no-favourite-chefs',
  standalone: true,
  imports: [CommonModule, RouterModule, ButtonModule, IconsComponent],
  templateUrl: './no-favourite-chefs.component.html',
  styleUrls: ['./no-favourite-chefs.component.scss'],
})
export class NoFavouriteChefsComponent {}
