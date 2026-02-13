/* eslint-disable @typescript-eslint/no-explicit-any */
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import {
  ReactiveFormsModule,
  FormGroup,
  FormBuilder,
} from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { GenieService } from '@cookingenie/utility';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-genie-other-information',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './genie-other-information.component.html',
  styleUrls: ['./genie-other-information.component.scss'],
})
export class GenieOtherInformationComponent implements OnInit {
  @Output() emitCloseEvent = new EventEmitter();
  @Input() genieId: any;
  @Input() genieData: any;
  public obj = { apiCalled: false, isClose: false };

  gid: any;
  dynamicForm!: FormGroup;
  existingPhoneNo: any;
  existingEmail: any;
  page: null | undefined;
  filter: any;
  edit = false;

  constructor(
    private _alertService: ToastrService,
    private genieService: GenieService,
    private formBuilder: FormBuilder
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.getGenieOtherInfo();
  }

  closeComponent(): void {
    this.emitCloseEvent.emit(this.obj);
  }

  getGenieOtherInfo(): void {
    this.dynamicForm.controls.faceBookPageLink.setValue(
      this.genieData.faceBookPageLink
    );
    this.dynamicForm.controls.twitterPageLink.setValue(
      this.genieData.twitterPageLink
    );
    this.dynamicForm.controls.instagramPageLink.setValue(
      this.genieData.instagramPageLink
    );
    this.dynamicForm.controls.youTubePageLink.setValue(
      this.genieData.youTubePageLink
    );
    this.dynamicForm.controls.hobbies.setValue(this.genieData.hobbies);
    this.dynamicForm.controls.introduction.setValue(
      this.genieData.introduction
    );
  }

  initForm(): void {
    this.dynamicForm = this.formBuilder.group({
      genieId: [this.genieId],
      faceBookPageLink: [null],
      twitterPageLink: [null],
      instagramPageLink: [null],
      youTubePageLink: [null],
      hobbies: [null],
      introduction: [null],
    });
  }

  onSubmit(): void {
    if (this.dynamicForm.valid) {
      this.genieService
        .saveGenieOtherInformation(this.dynamicForm.value)
        .subscribe((result) => {
          this._alertService.success('Details update successfully.');
          this.obj.apiCalled = true;
          this.closeComponent();
        });
    }
  }
}
