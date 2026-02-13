import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { addressRoutes, addressRoutesDeclarations } from './lib.routes';
import { ButtonModule } from '@cookingenie/button';
import { IconsComponent } from '@cookingenie/icons';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AddressKitchenCardComponent } from '@cookingenie/card';
import { SkeletonLoaderComponent } from '@cookingenie/skeleton-loader';
import { ImageUploaderComponent } from '@cookingenie/forms';
import { AddAddressFormComponent } from '@cookingenie/add-address-form';
import { UiDialogModule } from '@cookingenie/dialog';

const ImportModules = [
  ButtonModule,
  IconsComponent,
  ReactiveFormsModule,
  FormsModule,
  AddressKitchenCardComponent,
  SkeletonLoaderComponent,
  ImageUploaderComponent,
  AddAddressFormComponent,
  UiDialogModule,
];

@NgModule({
  imports: [CommonModule, ImportModules, RouterModule.forChild(addressRoutes)],
  declarations: [addressRoutesDeclarations],
  exports: [],
})
export class AddressModule {}
