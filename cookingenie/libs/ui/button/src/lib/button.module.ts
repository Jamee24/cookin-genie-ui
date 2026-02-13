import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IconsComponent } from '@cookingenie/icons';
import { ButtonDirective } from './button.directive';
import { IconButtonDirective } from './icon-button.directive';

@NgModule({
  imports: [CommonModule, IconsComponent],
  declarations: [ButtonDirective, IconButtonDirective],
  exports: [ButtonDirective, IconButtonDirective],
})
export class ButtonModule { }
