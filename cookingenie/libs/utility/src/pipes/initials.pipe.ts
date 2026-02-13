import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'initials',
  standalone: true,
})
export class InitialsPipe implements PipeTransform {
  
  transform(fullName: string): string {
    // Split the full name into individual words
    const trimFullName = fullName.trim();
    const nameParts = trimFullName.split(' ');

    // Get the first name and last name initial
    const firstName = nameParts[0];
    const lastNameInitial = nameParts.length > 1 ? nameParts[nameParts.length - 1].charAt(0) : '';

    // Combine and return the initials
    return `${firstName} ${lastNameInitial ? lastNameInitial + '.': ''}`;
  }
}
