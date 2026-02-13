import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { GenieService } from '@cookingenie/utility';

@Component({
  selector: 'app-inactive-profile-modal',
  templateUrl: './inactive-profile-modal.component.html',
  styleUrls: ['./inactive-profile-modal.component.scss'],
})
export class InactiveProfileModalComponent implements OnInit {
  @Output() emitCloseEvent = new EventEmitter();
  @Output() emitResponseEvent = new EventEmitter();

  @Input() genieId: any;
  public manageTabId: any;
  currentPage: any;
  public statusId: boolean;
  public stage: any;
  public inactiveReasonForm!: FormGroup;
  public submitted = false;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private genieService: GenieService,
    private alertService: ToastrService
  ) {
    this.initForm();
  }

  ngOnInit(): void {}

  initForm(): void {
    this.inactiveReasonForm = this.fb.group({
      reason: ['', [Validators.required]],
    });
  }

  closeComponent(): void {
    this.emitCloseEvent.emit(true);
  }

  onSubmitResponse(): void {
    this.submitted = true;

    if (this.inactiveReasonForm.invalid) {
      return;
    } else {
      if (this.manageTabId == 1) {
        this.stage = 'Interview';
      } else if (this.manageTabId == 2) {
        this.stage = 'Screening';
      } else if (this.manageTabId == 3) {
        this.stage = 'Inactive';
      } else if (this.manageTabId == 4) {
        this.stage = 'Active';
      } else if (this.manageTabId == 5) {
        this.stage = 'Disqaulified';
      }
      var model = {
        Stage: this.stage,
        Reason: this.inactiveReasonForm.controls['reason'].value,
        statusId: this.statusId,
      };
      this.genieService
        .MarkInactive(this.genieId, model)
        .subscribe((result) => {
          this.alertService.success('Inactive successfully');
          var eventmodel = {
            tab: this.manageTabId,
            reload: true,
            currentPage: this.currentPage,
          };
          this.genieService.updatemanageGenieListSubject.next(eventmodel);
          this.router.navigate(['/genie/list', this.manageTabId]);
          this.emitResponseEvent.emit(true);
        });
    }
  }
}
