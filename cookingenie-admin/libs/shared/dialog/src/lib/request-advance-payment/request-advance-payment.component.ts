import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import {
  FormsModule,
  ReactiveFormsModule,
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { Guid } from 'guid-typescript';
import { ToastrService } from 'ngx-toastr';
import { DisbursementService, NumericDirective } from '@cookingenie/utility';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-request-advance-payment',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, NumericDirective],
  templateUrl: './request-advance-payment.component.html',
  styleUrls: ['./request-advance-payment.component.scss'],
})
export class RequestAdvancePaymentComponent implements OnInit {
  @Output() emitCloseEvent = new EventEmitter();
  @Input() orderData: any;

  public orderId = Guid.EMPTY;
  private obj = { apiCalled: false, isClose: true };

  public dynamicForm!: FormGroup;
  submitted = false;

  constructor(
    private formBuilder: FormBuilder,
    private alertService: ToastrService,
    private disbursmentService: DisbursementService
  ) {}

  ngOnInit(): void {
    this.createDynamicForm();
  }

  createDynamicForm(): void {
    this.dynamicForm = this.formBuilder.group({
      amount: new FormControl(null, [Validators.required]),
    });
  }
  get f() {
    return this.dynamicForm.controls;
  }

  submit() {
    this.submitted = true;
    if (this.dynamicForm.valid) {
      const model = {
        orderNo: this.orderData.orderNo,
        genieId: this.orderData.chefId,
        orderAmount: this.orderData.orderAmount,
        orderAmountForGenie: this.orderData.orderAmountForGenie,
        advanceAmount: this.dynamicForm.value.amount,
      };
      if (model.advanceAmount > model.orderAmountForGenie) {
        this.alertService.warning(
          'Requested amount can not be greater than actual order amount.'
        );
        return;
      }

      const emailModel = {
        genieId: this.orderData.chefId,
        advanceAmount: this.dynamicForm.value.amount,
      };
      this.disbursmentService
        .RequestForAdvancePayment(model)
        .subscribe((result) => {
          if (result?.data) {
            this.alertService.success(
              'Advance Payment Request of ' +
                this.orderData.chefName +
                ' has been raised successfully!'
            );
            this.disbursmentService
              .RequestForAdvancePaymentEmail(emailModel)
              .subscribe((result) => {
                if (result?.data) {
                  this.closeComponent();
                }
              });
          }
        });
      this.closeComponent();
    }
  }

  closeComponent(): void {
    this.emitCloseEvent.emit(this.obj);
  }
}
