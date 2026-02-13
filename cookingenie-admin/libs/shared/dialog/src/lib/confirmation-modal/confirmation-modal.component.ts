/* eslint-disable @typescript-eslint/no-explicit-any */
import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { BsModalRef, ModalModule } from 'ngx-bootstrap/modal';

@Component({
  selector: 'app-confirmation-modal',
  standalone: true,
  imports: [CommonModule, ModalModule],
  templateUrl: './confirmation-modal.component.html',
  styleUrls: ['./confirmation-modal.component.scss'],
})
export class ConfirmationModalComponent {
  public data: any = null;
  public imagePath: any = null;
  public value: any = null;
  public confirmButtonText = 'Yes';
  public cancelButtonText = 'No';
  public isDisabled = false;
  @Output() emitResponse = new EventEmitter<any>();
  @Output() emitClose = new EventEmitter<any>();

  constructor(public bsModalRef: BsModalRef) { }

  confirm(): void {
    this.isDisabled = true;
    this.emitResponse.emit(this.value);
  }

  close(): void {
    this.emitClose.emit(true);
  }
}
