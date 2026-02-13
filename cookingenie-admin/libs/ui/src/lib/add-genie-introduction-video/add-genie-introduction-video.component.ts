import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import {
  FormGroup,
  FormBuilder,
  Validators,
  FormArray,
  ReactiveFormsModule,
} from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { GenieService } from '@cookingenie/utility';
import { GenieOtherInfoSidebarService } from '@cookingenie/utility';
import { Guid } from 'guid-typescript';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-genie-introduction-video',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-genie-introduction-video.component.html',
  styleUrls: ['./add-genie-introduction-video.component.scss'],
})
export class AddGenieIntroductionVideoComponent implements OnInit {
  @Output() emitCloseEvent = new EventEmitter();
  @Input() genieId: any;
  @Input() genieTypeId: number;
  public obj = { apiCalled: false, isClose: false };

  gId: any = 0;
  formGroup: FormGroup;
  index = 0;
  public submitted = false;

  constructor(
    private _alertService: ToastrService,
    private genieService: GenieService,
    private genieOtherInfoSidebarService: GenieOtherInfoSidebarService,
    private formBuilder: FormBuilder
  ) {
    this.genieOtherInfoSidebarService.GenieIntroVideoSubjectObs.subscribe(
      (result) => {
        this.gId = this.genieId;
      }
    );
  }

  ngOnInit(): void {
    this.setFormValidation();
    this.getGenieIntroductionVideo(this.genieId);
  }

  closeComponent(): void {
    this.emitCloseEvent.emit(this.obj);
  }
  // toggleBar() {
  //   this.genieOtherInfoSidebarService.toggleGenieIntroVideoEditBar({ genieId: 0, flag: false });
  // }

  setFormValidation() {
    this.formGroup = this.formBuilder.group({
      GenieIntroductionVideoEditModel: this.formBuilder.array([]),
    });
  }

  CreateDynamicRawMaterial() {
    return this.formBuilder.group({
      Id: [Guid.EMPTY],
      GenieId: [this.genieId],
      Link: ['', [Validators.required]],
    });
  }

  get DynamicRawMaterials(): FormArray {
    return this.formGroup.get(
      'GenieIntroductionVideoEditModel'
    ) as FormArray;
  }

  addNewLink() {
    let fg = this.CreateDynamicRawMaterial();
    this.DynamicRawMaterials.push(fg);
  }

  removeItemFormArray(index, id) {
    this.index = this.index;
    this.DynamicRawMaterials.removeAt(index);
    if (id != Guid.EMPTY) {
      this.genieService.deleteGenieIntroVideo(id).subscribe((result) => {
        this._alertService.success('Deleted successfully.');
      });
    }
  }

  getGenieIntroductionVideo(id): void {
    this.genieService.getGenieIntroVideo(id).subscribe((result) => {
      const control = this.formGroup.get(
        'GenieIntroductionVideoEditModel'
      ) as FormArray;
      if (result?.data?.length > 0) {
        result?.data.forEach((x) => {
          control.push(
            this.formBuilder.group({
              Id: [x.id],
              GenieId: [x.genieId],
              Link: [x.link, [Validators.required]],
            })
          );
        });
      } else {
        this.formGroup = this.formBuilder.group({
          GenieIntroductionVideoEditModel: this.formBuilder.array([
            this.CreateDynamicRawMaterial(),
          ]),
        });
      }
    });
  }

  submit(): void {
    this.submitted = true;
    if (this.formGroup.valid) {
      this.genieService
        .saveGenieIntroVideo(this.formGroup.value)
        .subscribe((result) => {
          this._alertService.success('Added successfully.');
          this.obj.apiCalled = true;
          this.closeComponent();
        });
    }
  }
}
