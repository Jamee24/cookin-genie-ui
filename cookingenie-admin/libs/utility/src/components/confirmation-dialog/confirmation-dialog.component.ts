import { Component, OnInit, Input, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BsModalRef, ModalModule } from 'ngx-bootstrap/modal';

@Component({
  selector: 'app-confirmation-dialog',
  standalone: true,
  imports: [CommonModule, ModalModule],
  templateUrl: './confirmation-dialog.component.html',
  styleUrl: './confirmation-dialog.component.scss',
})
export class ConfirmationDialogComponent {
  @Input() title = '';
  @Input() message = '';
  @Input() btnOkText = '';
  @Input() btnCancelText = '';
  @Input() showCancelBtn = false;

  // eslint-disable-next-line @angular-eslint/no-output-on-prefix
  @Output() onClose = new EventEmitter<boolean>();

  constructor(public bsModalRef: BsModalRef) { }

  public decline() {
    this.onClose.emit(false);
    this.bsModalRef.hide();
  }

  public accept() {
    this.onClose.emit(true);
    this.bsModalRef.hide();
  }

  public dismiss() {
    this.bsModalRef.hide();
  }
}
