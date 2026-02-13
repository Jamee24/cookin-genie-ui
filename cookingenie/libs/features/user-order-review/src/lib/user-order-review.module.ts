import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import {
  userOrderReviewRoutes,
  userOrderReviewRoutesDeclarations,
} from './lib.routes';
import { ButtonModule } from '@cookingenie/button';
import { IconsComponent } from '@cookingenie/icons';
import { ReactiveFormsModule } from '@angular/forms';
import { ReviewOrderComponent } from './review-order/review-order.component';
import { ReviewPlatformComponent } from './review-platform/review-platform.component';
import { SkeletonLoaderComponent } from '@cookingenie/skeleton-loader';

const ImportModules = [ButtonModule, IconsComponent, ReactiveFormsModule, SkeletonLoaderComponent];

@NgModule({
  imports: [
    CommonModule,
    ImportModules,
    RouterModule.forChild(userOrderReviewRoutes),
  ],
  declarations: [
    userOrderReviewRoutesDeclarations,
    ReviewOrderComponent,
    ReviewPlatformComponent,
  ],
  exports: [ReviewOrderComponent, ReviewPlatformComponent],
})
export class UserOrderReviewModule {}
