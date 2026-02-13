import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import {
  TagManagementRoutingModule,
  TagManagementRoutingDeclarations,
} from './tag-management-routing.module';
import { SharedModule } from '../../shared/shared.module';
import { TooltipModule } from 'ngx-bootstrap/tooltip';

@NgModule({
  declarations: [TagManagementRoutingDeclarations],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    TagManagementRoutingModule,
    SharedModule,
    TooltipModule,
  ],
})
export class TagManagementModule {}
