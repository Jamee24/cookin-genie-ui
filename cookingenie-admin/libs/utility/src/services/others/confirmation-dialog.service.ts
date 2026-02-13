import { Injectable } from '@angular/core';
import { ConfirmationDialogComponent } from '../../components/confirmation-dialog/confirmation-dialog.component';
import { BsModalService, BsModalRef } from 'ngx-bootstrap/modal';

@Injectable({
  providedIn: 'root',
})
export class ConfirmationDialogService {
  constructor(private modalService: BsModalService) {}

  public confirm(
    title: string,
    message: string,
    btnOkText: string = 'OK',
    btnCancelText: string = 'Cancel',
    dialogSize: 'sm' | 'lg' = 'sm',
    showCancelBtn: boolean = true
  ): Promise<boolean> {
    const config = {
      initialState: {
        title,
        message,
        btnOkText,
        btnCancelText,
        showCancelBtn,
      },
      class: `modal-dialog-centered ${
        dialogSize === 'sm' ? 'modal-sm' : 'modal-lg'
      }`,
    };

    const modalRef: BsModalRef = this.modalService.show(
      ConfirmationDialogComponent,
      config
    );

    return new Promise<boolean>((resolve, reject) => {
      modalRef.content.onClose.subscribe((result: boolean) => {
        resolve(result);
      });

      modalRef.onHide.subscribe(() => {
        reject();
      });
    });
  }
}
