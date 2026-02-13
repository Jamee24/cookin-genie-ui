import { Directive, HostListener, Renderer2, ElementRef } from '@angular/core';

@Directive({
  selector: '[appHoverBlur]',
  standalone: true
})
export class HoverBlurDirective {
  constructor(private elementRef: ElementRef, private renderer: Renderer2) {}
  @HostListener('mouseenter') mouseover(eventData: Event) {
    this.renderer.addClass(this.elementRef.nativeElement, 'toggle_slots');
  }

  @HostListener('mouseleave') mouseleave(eventData: Event) {
    this.renderer.removeClass(this.elementRef.nativeElement, 'toggle_slots');
  }
}
