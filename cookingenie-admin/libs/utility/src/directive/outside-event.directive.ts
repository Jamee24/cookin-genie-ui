import {
  Directive,
  ElementRef,
  Output,
  HostListener,
  EventEmitter,
} from '@angular/core';

@Directive({
  selector: '[appOutsideEvent]',
  standalone: true
})
export class OutsideEventDirective {
  constructor(private _elementRef: ElementRef) {}

  @Output() appOutsideEvent: EventEmitter<any> =
    new EventEmitter();

  @HostListener('document:click', ['$event.target']) onMouseEnter(
    targetElement
  ) {
    const clickedInside =
      this._elementRef.nativeElement.contains(targetElement);
    if (!clickedInside) {
      this.appOutsideEvent.emit(null);
    }
  }
}
