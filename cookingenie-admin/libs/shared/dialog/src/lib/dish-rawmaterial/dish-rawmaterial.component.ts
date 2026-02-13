/* eslint-disable @typescript-eslint/no-explicit-any */
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import {
  FormGroup,
  FormBuilder,
  Validators,
  FormArray,
  FormsModule,
  ReactiveFormsModule,
} from '@angular/forms';
import { Guid } from 'guid-typescript';
import { ToastrService } from 'ngx-toastr';
import { MenuItemsService, MenuRawMaterialService } from '@cookingenie/utility';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dish-rawmaterial',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './dish-rawmaterial.component.html',
  styleUrls: ['./dish-rawmaterial.component.scss'],
})
export class DishRawmaterialComponent implements OnInit {
  @Output() emitCloseEvent = new EventEmitter();
  @Input() menuId: any;
  formGroup!: FormGroup;
  public obj = { apiCalled: false, isClose: false };
  @Input() portion4: any = 0;
  @Input() portion8: any = 0;
  index = 0;
  measurements: any = [
    { value: 'Lb', text: 'Lb' },
    { value: 'Kg', text: 'Kg' },
    { value: 'Oz', text: 'Oz' },
    { value: 'Ltr', text: 'Ltr' },
    { value: 'Cups', text: 'Cups' },
  ];

  constructor(
    private _alertService: ToastrService,
    private menuItemsService: MenuItemsService,
    private formBuilder: FormBuilder,
    private menuRawMaterialService: MenuRawMaterialService
  ) {}

  ngOnInit(): void {
    this.setFormValidation();
    this.getRawMaterial(this.menuId);
  }

  setFormValidation() {
    this.formGroup = this.formBuilder.group({
      RawMaterials: this.formBuilder.array([]),
    });
  }

  CreateDynamicRawMaterial() {
    if (this.portion4 == 0) {
      return this.formBuilder.group({
        Id: [Guid.EMPTY],
        ItemId: [this.menuId],
        RawMaterialName: ['', [Validators.required]],
        Portion4Quantity: [{ value: null, disabled: true }],
        Portion8Quantity: [null, [Validators.required]],
        Measurement: [null, [Validators.required]],
      });
    } else if (this.portion8 == 0) {
      return this.formBuilder.group({
        Id: [Guid.EMPTY],
        ItemId: [this.menuId],
        RawMaterialName: ['', [Validators.required]],
        Portion4Quantity: [null, [Validators.required]],
        Portion8Quantity: [{ value: null, disabled: true }],
        Measurement: [null, [Validators.required]],
      });
    } else {
      return this.formBuilder.group({
        Id: [Guid.EMPTY],
        ItemId: [this.menuId],
        RawMaterialName: ['', [Validators.required]],
        Portion4Quantity: [null, [Validators.required]],
        Portion8Quantity: [null, [Validators.required]],
        Measurement: [null, [Validators.required]],
      });
    }
  }

  get DynamicRawMaterials(): FormArray {
    return this.formGroup.get('RawMaterials') as FormArray;
  }

  addRawMaterials() {
    let fg = this.CreateDynamicRawMaterial();
    this.DynamicRawMaterials.push(fg);
  }

  removeUserGroup(index: number, id:any) {
    this.index = index;
    this.DynamicRawMaterials.removeAt(index);
    if (id != Guid.EMPTY) {
      this.menuItemsService.deleteRawMaterial(id).subscribe(() => {
        // empty
      });
    }
  }

  getRawMaterial(id: any): void {
    this.menuItemsService.getRawMaterial(id).subscribe((result) => {
      const control = this.formGroup.get('RawMaterials') as FormArray;
      if (result?.data?.rawMaterials.length > 0) {
        result?.data?.rawMaterials.forEach((x: any) => {
          if (this.portion4 == 0) {
            control.push(
              this.formBuilder.group({
                Id: [x.id],
                ItemId: [x.itemId],
                RawMaterialName: [x.rawMaterialName, [Validators.required]],
                Portion4Quantity: [
                  { value: x.portion4Quantity, disabled: true },
                ],
                Portion8Quantity: [x.portion8Quantity, [Validators.required]],
                Measurement: [x.measurement, [Validators.required]],
              })
            );
          } else if (this.portion8 == 0) {
            control.push(
              this.formBuilder.group({
                Id: [x.id],
                ItemId: [x.itemId],
                RawMaterialName: [x.rawMaterialName, [Validators.required]],
                Portion4Quantity: [x.portion4Quantity, [Validators.required]],
                Portion8Quantity: [
                  { value: x.portion8Quantity, disabled: true },
                ],
                Measurement: [x.measurement],
              })
            );
          } else {
            control.push(
              this.formBuilder.group({
                Id: [x.id],
                ItemId: [x.itemId],
                RawMaterialName: [x.rawMaterialName, [Validators.required]],
                Portion4Quantity: [x.portion4Quantity, [Validators.required]],
                Portion8Quantity: [x.portion8Quantity, [Validators.required]],
                Measurement: [x.measurement, [Validators.required]],
              })
            );
          }
        });
      } else {
        this.formGroup = this.formBuilder.group({
          RawMaterials: this.formBuilder.array([
            this.CreateDynamicRawMaterial(),
          ]),
        });
      }
    });
  }
  submit(): void {
    if (this.formGroup.valid) {
      this.menuItemsService
        .insertRawMaterial(this.formGroup.getRawValue())
        .subscribe((result) => {
          this._alertService.success('Added successfully.');
        });
    }
  }
  closeComponent(): void {
    this.emitCloseEvent.emit(this.obj);
  }

  numberOnly(event: any): boolean {
    const charCode = event.which ? event.which : event.keyCode;
    if (charCode > 31 && (charCode < 48 || charCode > 57)) {
      return false;
    }
    return true;
  }
}
