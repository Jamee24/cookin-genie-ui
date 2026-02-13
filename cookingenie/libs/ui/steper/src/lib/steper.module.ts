import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SteperDirective } from './steper.directive';
import { SteperComponent } from './steper.component';
import { IconsComponent } from '@cookingenie/icons';
import { ButtonModule } from '@cookingenie/button';

@NgModule({
  imports: [
    CommonModule,
    IconsComponent,
    ButtonModule
  ],
  declarations: [
    SteperComponent,
    SteperDirective,
  ],
  exports:[
    SteperComponent
  ]
})
export class SteperModule {}
