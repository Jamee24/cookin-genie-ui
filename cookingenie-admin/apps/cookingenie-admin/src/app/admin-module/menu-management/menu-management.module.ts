import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
  MenuManagementRoutingModule,
  MenuManagementRoutingDeclarations,
} from './menu-management-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from '../../shared/shared.module';
import { BsDropdownModule } from 'ngx-bootstrap/dropdown';
import { BsDatepickerModule } from 'ngx-bootstrap/datepicker';
import { NgSelectModule } from '@ng-select/ng-select';
import { TooltipModule } from 'ngx-bootstrap/tooltip';
// import { MaterialModule } from './../../material.module';
import { ImageCropperModule } from 'ngx-image-cropper';
import { ModalModule } from 'ngx-bootstrap/modal';
import { ImageUploadComponent } from '@cookingenie/ui';

const ImportModules = [
  FormsModule,
  ReactiveFormsModule,
  SharedModule,
  // MaterialModule,
  ModalModule.forRoot(),
  BsDropdownModule.forRoot(),
  BsDatepickerModule.forRoot(),
  TooltipModule.forRoot(),
  NgSelectModule,
  ImageCropperModule,
  ImageUploadComponent,
];

@NgModule({
  declarations: [MenuManagementRoutingDeclarations],
  imports: [CommonModule, MenuManagementRoutingModule, ImportModules],
})
export class MenuManagementModule {}
