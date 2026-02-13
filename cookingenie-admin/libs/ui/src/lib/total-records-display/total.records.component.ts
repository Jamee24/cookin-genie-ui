/* eslint-disable @typescript-eslint/no-explicit-any */
import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-total-records-display',
  standalone: true,
  imports: [CommonModule],
  template: `<ng-container *ngIf="Type === 1">
      <span
        >Showing
        <span [id]="prefix+'pagination-record-start'">
        {{
          pagingModel.totalRecords > 0
            ? (pagingModel.currentPage - 1) * pagingModel.pageSize + 1
            : 0
        }}</span>-
        <span [id]="prefix+'pagination-record-end'">{{
          pagingModel.currentPage * pagingModel.pageSize >
          pagingModel.totalRecords
            ? pagingModel.totalRecords
            : pagingModel.currentPage * pagingModel.pageSize
        }}</span>
        of <span [id]="prefix+'pagination-total-record'">{{ pagingModel.totalRecords }}</span> record(s)</span
      >
    </ng-container>
    <ng-container *ngIf="Type === 2">
      <h6 class="mb-0">
        {{
          pagingModel.totalRecords > 0
            ? (pagingModel.currentPage - 1) * pagingModel.pageSize + 1
            : 0
        }}-{{
          pagingModel.currentPage * pagingModel.pageSize >
          pagingModel.totalRecords
            ? pagingModel.totalRecords
            : pagingModel.currentPage * pagingModel.pageSize
        }}
        of {{ pagingModel.totalRecords }}
      </h6>
    </ng-container>`,
  styles: [
    `
      h6 {
        font-size: 12px;
        font-weight: 600;
        color: $theme-dark-grey;
      }
    `,
  ],
})
export class TotalRecordsComponent {
  @Input() prefix='';
  @Input() pagingModel: any = {};
  @Input() Type = 1;
}
