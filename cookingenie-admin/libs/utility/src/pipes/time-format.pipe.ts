import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'Time24To12Format',
  standalone: true
})
export class TimeFormatPipe implements PipeTransform {
  transform(value: any): any {
    const [hourString, minute] = value.split(':');
    const hour = +hourString % 24;
    return (hour % 12 || 12) + ':' + minute + (hour < 12 ? ' AM' : ' PM');
  }
}
