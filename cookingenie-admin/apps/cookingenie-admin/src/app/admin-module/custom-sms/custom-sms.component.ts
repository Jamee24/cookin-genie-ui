import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { CustomerService } from '@cookingenie/utility';

@Component({
  selector: 'app-custom-sms',
  templateUrl: './custom-sms.component.html',
  styleUrls: ['./custom-sms.component.scss'],
})
export class CustomSmsComponent implements OnInit {
  public customMessage =
    'Season’s Greetings from CookinGenie!\nLooking for a last - minute chef ? Let a Genie simplify your next holiday party. Browse menu and book a chef at https://www.cookingenie.com.';
  public smsDynamicForm: FormGroup;
  submittedSMSForm = false;

  constructor(
    private formBuilder: FormBuilder,
    private alertService: ToastrService,
    private customerService: CustomerService
  ) {}

  ngOnInit(): void {
    this.createSMSDynamicForm();
    this.smsDynamicForm.get('customsms').setValue(this.customMessage);
  }

  createSMSDynamicForm(): void {
    this.smsDynamicForm = this.formBuilder.group({
      customsms: new FormControl(null, [Validators.required]),
    });
  }
  get fsms() {
    return this.smsDynamicForm.controls;
  }

  submitCustomSMS() {
    this.submittedSMSForm = true;
    if (this.smsDynamicForm.valid) {
      const model = {
        paragraph: this.smsDynamicForm.value.customsms,
      };
      this.customerService.customSMSToCustomer(model).subscribe((result) => {});
      this.alertService.success('SMS sent to customer successfully!');
    }
  }
}
