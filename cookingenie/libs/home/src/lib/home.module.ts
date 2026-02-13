import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Route } from '@angular/router';
import { homeRoutes } from './lib.routes';
import { HomeComponent } from './home.component';
import { HomeHeroComponent } from './home-hero/home-hero.component';
import { HomeHowItWorkComponent } from './home-how-it-work/home-how-it-work.component';

import { IconsComponent } from '@cookingenie/icons';
import { HomeWonderfulChefsComponent } from './home-wonderful-chefs/home-wonderful-chefs.component';
import { HomeWhyCookingenieComponent } from './home-why-cookingenie/home-why-cookingenie.component';
import { HomeMidHeroComponent } from './home-mid-hero/home-mid-hero.component';
import { HomeGiftExperienceComponent } from './home-gift-experience/home-gift-experience.component';
import { HomeCuisinesComponent } from './home-cuisines/home-cuisines.component';
import { HomeGetAppComponent } from './home-get-app/home-get-app.component';
import { HomeTestimonialsComponent } from './home-testimonials/home-testimonials.component';
import { ChefCardHomeComponent, IconCardComponent } from '@cookingenie/card';
import { ButtonModule } from '@cookingenie/button';
import { CalendarComponent } from '@cookingenie/calendar';
import { HeaderSearchComponent, SearchComponent } from '@cookingenie/search';
import { HomeBannerComponent } from './home-banner/home-banner.component';
import { InitialsPipe } from '@cookingenie/utility';
import { ReactiveFormsModule } from '@angular/forms';
import { NgxMaskDirective, provideNgxMask } from 'ngx-mask';

@NgModule({
  imports: [
    CommonModule,
    RouterModule.forChild(homeRoutes),
    IconsComponent,
    IconCardComponent,
    ChefCardHomeComponent,
    ButtonModule,
    CalendarComponent,
    SearchComponent,
    HeaderSearchComponent,
    InitialsPipe,
    ReactiveFormsModule,
    NgxMaskDirective
  ],
  exports: [RouterModule],
  declarations: [
    HomeComponent,
    HomeHeroComponent,
    HomeHowItWorkComponent,
    HomeWonderfulChefsComponent,
    HomeWhyCookingenieComponent,
    HomeMidHeroComponent,
    HomeGiftExperienceComponent,
    HomeCuisinesComponent,
    HomeGetAppComponent,
    HomeTestimonialsComponent,
    HomeBannerComponent,
  ],
  providers: [
    provideNgxMask()
  ]
})
export class HomeModule {}
