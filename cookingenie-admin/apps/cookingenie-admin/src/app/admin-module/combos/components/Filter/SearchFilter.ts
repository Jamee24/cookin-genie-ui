import { Pipe, PipeTransform } from '@angular/core';
import { IGenieViewModel } from './Model/IGenieViewModel';

@Pipe({
  name: 'searchGenieFilter',
})
export class SearchGenieFilterPipe implements PipeTransform {
  transform(data: any, searchText?: string, propertyName?: string): any {
    if (searchText === undefined) {
      return data;
    } else {
      let filteredData = data.data.filter((obj) =>
        obj[propertyName].toLowerCase().includes(searchText.toLowerCase())
      );
      return filteredData;
    }
  }
}
