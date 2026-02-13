import { LocationDateOverlayComponent } from '@cookingenie/explore';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { genieRoutes, genieRoutesDeclarations } from './lib.routes';
import { UiDialogModule } from '@cookingenie/dialog';
import { AvatarComponent } from '@cookingenie/avatar';
import { ButtonModule } from '@cookingenie/button';
import { IconsComponent } from '@cookingenie/icons';
import { InitialsPipe } from '@cookingenie/utility';
import { SkeletonLoaderComponent } from '@cookingenie/skeleton-loader';
import { TagComponent, ToggleTagComponent } from '@cookingenie/tag';
import { CalendarComponent } from '@cookingenie/calendar';
import { ChefCardComponent, ChefSpecialCardComponent, CollageComponent, ContactUsCardComponent, CustomizeChefSpecialCardComponent, DishCardComponent, FilterCardComponent, MealPrepCardComponent, OrderSummaryComponent, ChefBannerComponent } from '@cookingenie/card';
import { AccordionComponent } from '@cookingenie/accordion';
import { DrawerComponent } from '@cookingenie/ui/drawer';
import { ReadMoreComponent } from '@cookingenie/ui/misc';
import { ReactiveFormsModule } from '@angular/forms';
import { PaginationComponent } from '@cookingenie/pagination';
import { NgxMaskDirective, NgxMaskPipe, provideNgxMask } from 'ngx-mask';
import { PricePersonDropdownComponent } from '@cookingenie/dropdown';

const ImportModules = [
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
    TagComponent,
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
    PricePersonDropdownComponent,
    ChefBannerComponent
]

@NgModule({
  imports: [
    CommonModule,
    RouterModule.forChild(genieRoutes),
    ImportModules
  ],
  declarations: [
    genieRoutesDeclarations
  ],
  providers: [provideNgxMask()],
})
export class GenieModule { }
