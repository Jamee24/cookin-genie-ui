/* eslint-disable @typescript-eslint/no-explicit-any */
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'genieSearchFilter',
  standalone: true,
})
export class GenieSearchFilterPipe implements PipeTransform {
  transform(data: any, searchText?: string, propertyName?: string): any {
    if (searchText === undefined) {
      return data;
    } else {
      const filteredData = data.data.filter((obj: any) =>
        obj[propertyName].toLowerCase().includes(searchText.toLowerCase())
      );
      return filteredData;
    }
  }
}
