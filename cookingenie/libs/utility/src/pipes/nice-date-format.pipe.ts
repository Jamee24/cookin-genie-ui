import { DatePipe } from '@angular/common';
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'niceDateFormat'
})
export class NiceDateFormatPipe implements PipeTransform {

  transform(value: any) {
    // let seconds = Math.floor((+new Date() - +new Date(value)));
    const nDate = new Date(value);
    const _value = Number(nDate);

    const dif = Math.floor(((Date.now() - _value) / 1000) / 86400);
    // dif < 30
    if (dif < 2) {
      return convertToNiceDate(value);
    } else {
      const datePipe = new DatePipe("en-US");
      value = datePipe.transform(value, 'MMM d, y');
      return value;
    }
  }
}

function convertToNiceDate(time: string) {
  const date = new Date(time)
  const diff = (((new Date()).getTime() - date.getTime()) / 1000);
  const daydiff = Math.floor(diff / 86400);

  if (isNaN(daydiff) || daydiff < 0 || daydiff >= 31)
    return '';

  return daydiff == 0 && (
    // diff < 60 && "Just now" ||
    // diff < 120 && "1 minute ago" ||
    // diff < 3600 && Math.floor(diff / 60) + " minutes ago" ||
    // diff < 7200 && "1 hour ago" ||
    diff < 86400 && "Today") ||
    daydiff == 1 && "Yesterday" ||
    daydiff < 7 && daydiff + " days ago" ||
    daydiff < 31 && Math.ceil(daydiff / 7) + " week(s) ago";
}


// import { DatePipe } from '@angular/common';
// import { Pipe, PipeTransform } from '@angular/core';

// @Pipe({
//   name: 'niceDateFormat'
// })
// export class NiceDateFormatPipe implements PipeTransform {
//   transform(value) {

//     const today = new Date()
//     const yesterday = new Date(today)
//     yesterday.setDate(yesterday.getDate() - 1)

//     if (value.getFullYear() == today.getFullYear() && value.getMonth() == today.getMonth() && value.getDate() == today.getDate())
//       return "Today";
//     else if (value.getFullYear() == yesterday.getFullYear() && value.getMonth() == yesterday.getMonth() && value.getDate() == yesterday.getDate())
//       return "Yesterday";
//     else {
//       return (new DatePipe("en-US")).transform(value, 'dd/MM/yyyy');
//     }
//   }
// }
