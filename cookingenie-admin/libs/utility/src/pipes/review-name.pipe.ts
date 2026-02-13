import { PipeTransform, Pipe } from '@angular/core';

@Pipe({
  name: 'reviewNamePipe',
  standalone: true,
})
export class ReviewNamePipe implements PipeTransform {
  transform(value: any) {
    let customerName = '';
    let name = value.split(' ');
    if (name.length == 1) {
      customerName = value;
    } else if (name.length == 2) {
      customerName = name[0] + ' ' + name[1].charAt(0);
    } else if (name.length == 3) {
      customerName = name[0] + ' ' + name[1] + ' ' + name[2].charAt(0);
    }

    return customerName;
  }
}
