/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  Component,
  EventEmitter,
  OnDestroy,
  OnInit,
  Output,
  ViewEncapsulation,
} from '@angular/core';

import {
  FormsModule,
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import { RouterModule } from '@angular/router';
import { BsModalRef, ModalModule } from 'ngx-bootstrap/modal';
import { Subject } from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-notify-modal',
  standalone: true,
  imports: [CommonModule, RouterModule, ModalModule, FormsModule, ReactiveFormsModule],
  templateUrl: './notify-modal.component.html',
  styleUrls: ['./notify-modal.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class NotifyModalComponent implements OnInit, OnDestroy {
  @Output() emitResponse = new EventEmitter();
  public modalTitle: any = '';
  public genieName: any = '';
  public genieId: any;
  public submitButtonText = '';
  public modalType = '';
  currentPage: any;
  public contactForm!: FormGroup;
  private ngUnsubscribe$ = new Subject<boolean>();

  constructor(
    public bsModalRef: BsModalRef,
    private fb: FormBuilder,
  ) {}

  ngOnInit(): void {
    this.initForm();
  }
  initForm(): void {
    this.contactForm = this.fb.group({
      reason: ['', [Validators.required]],
    });
  }
  get f() {
    return this.contactForm.controls;
  }

  onSubmitResponse(): void {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    } else {
      this.emitResponse.emit(this.contactForm.value.reason);
    }
  }

  ngOnDestroy(): void {
    this.ngUnsubscribe$.next(true);
    this.ngUnsubscribe$.complete();
  }
}
