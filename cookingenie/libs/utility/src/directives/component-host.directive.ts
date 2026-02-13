import { Directive, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[cgComponentHost]',
  standalone: true,
})
export class ComponentHostDirective {
  constructor(public readonly viewContainerRef: ViewContainerRef) {}
}
