import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { AccordionComponent } from '@cookingenie/accordion';
import { ButtonModule } from '@cookingenie/button';
import {
  ChefCardComponent,
  ChefSpecialCardComponent,
  FilterCardComponent,
  ContactUsCardComponent,
  DishCardComponent,
  OrderSummaryComponent,
  CustomizeChefSpecialCardComponent,
  CollageComponent,
  MealPrepCardComponent,
} from '@cookingenie/card';
import { IconsComponent } from '@cookingenie/icons';

import { exploreRoutes } from './explore.routes';
import { ExploreComponent } from './explore/explore.component';
import { ChefListComponent } from './chef-list/chef-list.component';
// import { DishListComponent } from './dish-list/dish-list.component';
import { LocationDateOverlayComponent } from './location-date-overlay/location-date-overlay.component';
import { AvatarComponent } from '@cookingenie/avatar';
import { ExploreShellComponent } from './shell.component';
import { ToggleTagComponent } from '@cookingenie/tag';
import { SkeletonLoaderComponent } from '@cookingenie/skeleton-loader';
import { CalendarComponent } from '@cookingenie/calendar';
import { DrawerComponent } from '@cookingenie/ui/drawer';
import { ReadMoreComponent } from '@cookingenie/ui/misc';
import { ReactiveFormsModule } from '@angular/forms';
import { UiDialogModule } from '@cookingenie/dialog';
import { PaginationComponent } from '@cookingenie/pagination';
import { ForNthDirective, InitialsPipe } from '@cookingenie/utility';
import { NgxMaskDirective, NgxMaskPipe, provideNgxMask } from 'ngx-mask';

@NgModule({
  declarations: [
    ExploreShellComponent,
    ExploreComponent,
    ChefListComponent,
    // DishListComponent,
  ],
  imports: [
    CommonModule,
    RouterModule.forChild(exploreRoutes),
    AvatarComponent,
    ChefCardComponent,
    ChefSpecialCardComponent,
    CustomizeChefSpecialCardComponent,
    FilterCardComponent,
    ButtonModule,
    IconsComponent,
    ContactUsCardComponent,
    AccordionComponent,
    DishCardComponent,
    LocationDateOverlayComponent,
    ToggleTagComponent,
    SkeletonLoaderComponent,
    CalendarComponent,
    DrawerComponent,
    OrderSummaryComponent,
    CollageComponent,
    ReadMoreComponent,
    ReactiveFormsModule,
    UiDialogModule,
    PaginationComponent,
    InitialsPipe,
    NgxMaskDirective,
    NgxMaskPipe,
    MealPrepCardComponent,
    ForNthDirective,
  ],
  providers: [provideNgxMask()],
  exports: [],
})
export class ExploreModule {}
