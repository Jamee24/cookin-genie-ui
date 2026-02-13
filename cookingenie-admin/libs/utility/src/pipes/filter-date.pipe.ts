import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filterDate',
  standalone: true,
})
export class FilterDatePipe implements PipeTransform {
  transform(value: any, ...args: any[]): any {
    const months = [
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
      'Sep',
      'Oct',
      'Nov',
      'Dec',
    ];
    const getfDate = value[0].getDate();
    const getfMonth = value[0].getMonth();
    const getSDate = value[1].getDate();
    const getSMonth = value[1].getMonth();
    const getSYear = value[1].getFullYear();
    return `${
      getfDate +
      ' ' +
      months[getfMonth] +
      ' to ' +
      getSDate +
      ' ' +
      months[getSMonth] +
      ' ' +
      getSYear
    }`;
  }
}
