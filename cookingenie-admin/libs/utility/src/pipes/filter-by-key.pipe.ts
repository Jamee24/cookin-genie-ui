/* eslint-disable @typescript-eslint/no-explicit-any */
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filterByKey',
  standalone: true,
})
export class FilterByKeyPipe implements PipeTransform {
  transform(items: any[], field: string, value: any): any[] {
    if (!items) return [];
    if (!value || value.length == 0) return items;
    return items.filter(
      (it) => it[field].toLowerCase().indexOf(value.toLowerCase()) != -1
    );
  }
}

@Pipe({
  name: 'filterByKeyBoolean',
  standalone: true,
})
export class FilterByKeyBooleanPipe implements PipeTransform {
  transform(items: any[], field: string, value: any): any[] {
    if (!items) return [];
    if (!value) return items;
    return items.filter((it) => it[field]);
  }
}

@Pipe({
  name: 'searchFilter',
  standalone: true,
})
export class SearchFilter implements PipeTransform {
  transform(
    data: any,
    search: string,
    filterMetadata: any,
    propertyName: string,
    propertyName2?: string,
  ): any {
    if (search === undefined) {
      return data;
    } else {
      let filteredData = data.filter((obj: any) =>
        obj[propertyName].toLowerCase().includes(search.toLowerCase())
      );
      if (propertyName2) {
        const filterData2 = filteredData.concat(
          data.filter((obj: any) =>
            obj[propertyName2].toLowerCase().includes(search.toLowerCase())
          )
        );
        filteredData = filterData2.reduce(
          (x: any, y: any) => (x.includes(y) ? x : [...x, y]),
          []
        );
      }
      filterMetadata.count = filteredData.length;
        return filteredData;
    }
  }
}
@Pipe({
  name: 'searchdishByName',
  standalone: true,
})
export class SearchDishByNameFilter implements PipeTransform {
  transform(data: any, search?: string, propertyName?: string): any {
    if (search === undefined) {
      return data;
    } else {
      let filteredData = data.filter((obj) =>
        obj[propertyName].toLowerCase().includes(search.toLowerCase())
      );
      //if (propertyName2) {
      //  let filterData2 = filteredData.concat(data.filter(obj => obj[propertyName2].toLowerCase().includes(search.toLowerCase())));
      //  filteredData = filterData2.reduce((x, y) => x.includes(y) ? x : [...x, y], [])
      //}
      //filterMetadata.count = filteredData.length;
      return filteredData;
    }
  }
}
