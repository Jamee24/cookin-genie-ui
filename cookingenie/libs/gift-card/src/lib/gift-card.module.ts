import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { giftCardRoutes } from './lib.route';
import { NgModule } from '@angular/core';
import { GiftCardComponent } from './gift-card/gift-card.component';

@NgModule({
  imports: [
    CommonModule,
    RouterModule.forChild(giftCardRoutes),
    GiftCardComponent
  ],
  exports: [RouterModule],
  declarations: [],
})
export class GiftCardModule {}
