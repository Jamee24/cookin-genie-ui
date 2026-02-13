import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filterListing',
  standalone: true,
})
export class FilterListingPipe implements PipeTransform {
  transform(items: any[], searchText: string, propertyNames: string[]): any[] {
    if (!items || !searchText || !propertyNames || propertyNames.length === 0) {
      return items;
    }

    searchText = searchText.toLowerCase();
    return items.filter((item) => {
      for (let propertyName of propertyNames) {
        if (
          item.hasOwnProperty(propertyName) &&
          typeof item[propertyName] === 'string'
        ) {
          if (item[propertyName].toLowerCase().includes(searchText)) {
            return true;
          }
        }
      }
      return false;
    });
  }
}
