import { DatePipe } from '@angular/common';
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'groupBy',
  standalone: true,
})
export class GroupByPipe implements PipeTransform {
  transform(value: Array<any>, field: string): Array<any> {
    const groupedObj = value.reduce((prev, cur) => {
      if (!prev[cur[field]]) {
        prev[cur[field]] = [cur];
      } else {
        prev[cur[field]].push(cur);
      }
      return prev;
    }, {});
    return Object.keys(groupedObj).map((key) => ({
      key,
      value: groupedObj[key],
    }));
  }
}

@Pipe({
  name: 'niceDateFormat',
  standalone: true,
})
export class NiceDateFormatPipe implements PipeTransform {
  transform(value: string) {
    const nDate = new Date(value);
    const _value = Number(nDate);

    const dif = Math.floor((Date.now() - _value) / 1000 / 86400);
    if (dif < 2) {
      return convertToNiceDate(value);
    } else {
      const datePipe = new DatePipe('en-US');
      value = datePipe.transform(value, 'MMM d, y');
      return value;
    }
  }
}

function convertToNiceDate(time: string) {
  const date = new Date(time);
  const  diff = (new Date().getTime() - date.getTime()) / 1000;
  const daydiff = Math.floor(diff / 86400);

  if (isNaN(daydiff) || daydiff < 0 || daydiff >= 31) return '';

  return (
    (daydiff == 0 && diff < 86400 && 'Today') ||
    (daydiff == 1 && 'Yesterday') ||
    (daydiff < 7 && daydiff + ' days ago') ||
    (daydiff < 31 && Math.ceil(daydiff / 7) + ' week(s) ago')
  );
}
