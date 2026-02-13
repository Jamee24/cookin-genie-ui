import { Directive, Input, ElementRef, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appFocus]',
  standalone: true
})
export class FocusDirective {
  @Input('appFocus') isFocused!: boolean;
  constructor(private hostElement: ElementRef, private renderer: Renderer2) {}
  ngOnInit() {
    if (this.isFocused) {
      this.hostElement.nativeElement.focus();
    }
  }
}
