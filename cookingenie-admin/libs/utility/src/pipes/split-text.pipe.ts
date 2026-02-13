import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'splitText',
  standalone: true,
})
export class SplitTextPipe implements PipeTransform {
  transform(value: any, ...args: any[]): any {
    // return value.split(',').join(', ');
    return value.split(',');
  }
}
