/* eslint-disable @typescript-eslint/no-explicit-any */
import { Pipe, PipeTransform } from '@angular/core';
import { orderBy } from 'lodash-es';
@Pipe({
  name: 'truncateText',
  standalone: true,
})
export class TruncateTextPipe implements PipeTransform {
  transform(value: string,  limit = 85, completeWords = false, ellipsis = '...'): any {
    if (completeWords) {
      limit = value.substr(0, limit).lastIndexOf(' ');
    }
    return `${value.substr(0, limit)}${ellipsis}`;
  }
}

@Pipe({
  name: 'orderByRelativrOrder',
  pure: false,
  standalone: true,
})
export class OrderByRelativrOrderPipe implements PipeTransform {
  transform(array: any, sortBy: string, order: any): any {
    if (array.length > 0) {
      const sortOrder = order ? order : 'asc'; // setting default ascending order
      return orderBy(array, [sortBy], [sortOrder]);
    }
  }
}
