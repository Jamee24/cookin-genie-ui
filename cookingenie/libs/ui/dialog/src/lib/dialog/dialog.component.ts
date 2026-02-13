import { Component, EventEmitter, HostBinding, Inject, Input, Output, ViewEncapsulation } from '@angular/core';
import { DialogSize } from '../dialog.type';
import { FadeInDelay, SlideUpAnimation } from '@cookingenie/utility';
import { DOCUMENT } from '@angular/common';

@Component({
  selector: 'cg-dialog',
  templateUrl: './dialog.component.html',
  styleUrls: ['./dialog.component.scss'],
  animations: [SlideUpAnimation, FadeInDelay],
  encapsulation: ViewEncapsulation.None
})
export class DialogComponent {

  @Input() size: DialogSize | '' = 'md';
  @Input() dialogTitle = '';
  @Input() dialogHeaderContent = '';
  @Input() hideHeader = false;
  @HostBinding("class.cg-modal") baseClass = true;
  @HostBinding('class.cg-modal-show') @Input() isOpen = false;

  // @Input() hasFooterContent = true;
  @Output() closed = new EventEmitter<void>();
  // @Output() closeModalEvent = new EventEmitter();
  // @Output() confirmModalEvent = new EventEmitter();

  constructor(@Inject(DOCUMENT) private document: Document) {}

  closeModal(): void {
    this.isOpen = false;
    this.document.body.classList.remove('tw-overflow-hidden');
    this.closed.emit();
  }

  openModal(): void {
    this.isOpen = true;
    this.document.body.classList.add('tw-overflow-hidden');
  }
}
