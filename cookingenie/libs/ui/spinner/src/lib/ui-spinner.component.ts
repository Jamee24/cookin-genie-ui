import { Component, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ZoomInAnimation } from '@cookingenie/utility';

@Component({
  selector: 'cg-spinner',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ui-spinner.component.html',
  styleUrls: ['./ui-spinner.component.scss'],
  animations: [ZoomInAnimation],
  encapsulation: ViewEncapsulation.None,
})
export class SpinnerComponent {}
