import { Directive, ViewContainerRef } from '@angular/core';

@Directive({
  selector: '[cookingenieSteper]',
})
export class SteperDirective {
  constructor(public viewContaianerRef: ViewContainerRef) {}
}
