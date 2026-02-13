import { element } from 'protractor';
import {
  Directive,
  ElementRef,
  EventEmitter,
  Output,
  HostListener,
  Input,
} from '@angular/core';
@Directive({
  selector: '[appClickOutside]',
  standalone: true
})
export class ClickOutsideDirective {
  // @Output('clickOutside') clickOutside: EventEmitter<any> = new EventEmitter();
  // @Input('appClickOutside') _appClickOutside: string;
  // constructor(private _elementRef: ElementRef) { }

  // @HostListener('document:click', ['$event']) onMouseEnter(event) {

  //   const clickedInside = this._elementRef.nativeElement.contains(event.target);

  //   if (!clickedInside) {
  //         // if(event.target.offsetParent.className != this._appClickOutside){
  //         //   this.clickOutside.emit(null);
  //         // }
  //           if($(event.target).closest('.'+this._appClickOutside)[0] == undefined){
  //           this.clickOutside.emit(null);
  //         }
  //   }
  // }

  constructor(private elementRef: ElementRef) {}

  @Output() appClickOutside = new EventEmitter<MouseEvent>();

  @HostListener('document:click', ['$event', '$event.target'])
  public onClick(event: MouseEvent, targetElement: HTMLElement): void {
    if (!targetElement) {
      return;
    }
    const clickedInside = this.elementRef.nativeElement.contains(targetElement);
    if (!clickedInside) {
      this.appClickOutside.emit(event);
    }
  }
}
