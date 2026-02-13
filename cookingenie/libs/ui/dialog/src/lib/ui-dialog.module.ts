import { IconsComponent } from '@cookingenie/icons';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DialogComponent } from './dialog/dialog.component';
import { ButtonModule } from '@cookingenie/button';

@NgModule({
  imports: [CommonModule, IconsComponent, ButtonModule],
  declarations: [DialogComponent],
  exports: [DialogComponent],
})
export class UiDialogModule {}
