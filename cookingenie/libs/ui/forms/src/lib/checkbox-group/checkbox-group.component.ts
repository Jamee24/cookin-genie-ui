/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  Component,
  Input,
  Output,
  EventEmitter,
  forwardRef,
  OnInit,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormArray, FormControl, FormGroup, FormsModule, NG_VALUE_ACCESSOR, ReactiveFormsModule } from '@angular/forms';
import { CheckboxGroupDirection, CheckboxGroupOption, CheckboxPosition } from './checkbox-group.type';
import { IconsComponent } from '@cookingenie/icons';
import { CHECKBOX_STATES } from '@cookingenie/utility';

const positionClasses: Record<CheckboxPosition, string> = {
  start: 'checkbox-group-label--start',
  end: 'checkbox-group-label--end'
}
const buildPostionClass = (position: CheckboxPosition = 'start') => {
  return `${positionClasses[position]}`
}
@Component({
  selector: 'cg-checkbox-group',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule, IconsComponent],
  templateUrl: './checkbox-group.component.html',
  styleUrls: ['./checkbox-group.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CheckboxGroupComponent),
      multi: true,
    },
  ],
})
export class CheckboxGroupComponent implements OnInit {
  @Input({ required: true }) options: CheckboxGroupOption[] = [];
  @Input() direction: CheckboxGroupDirection | '' = 'vertical';
  @Input() labelClasses = '';
  @Input() optionSelectAll = '';
  @Input() set checkBoxAlignment(position: CheckboxPosition) {
    this.checkboxPositionClass = buildPostionClass(position)
  }
  @Input() set state(value: CHECKBOX_STATES) {
    this.setAllOptionState(value);
  }
  @Input() spaceBetween = false;
  @Input() namePrefix = '';
  @Output() checkboxGroupValues = new EventEmitter<(string | number)[]>();
  public checkboxGroupFrom!: FormGroup;
  public selectedValues: any[] = [];
  public checkboxPositionClass = '';
  public setAllStateChecked = false;
  public setAllStateIndeterminate = false;


  ngOnInit() {
    this.createFormInputs();
  }

  createFormInputs() {
    this.checkboxGroupFrom = new FormGroup({
      list: this.createContols(this.options)
    });
    if (this.optionSelectAll) {
      const isAnyChecked = this.controls.value.includes(false);
      const isEveryUnChecked = this.controls.value.every((x: boolean) => !x);
      if (isAnyChecked) {
        if (isEveryUnChecked) {
          this.setAllStateChecked = false;
          this.setAllStateIndeterminate = false;
        } else {
          this.setAllStateChecked = false;
          this.setAllStateIndeterminate = true;
        }
      } else {
        this.setAllStateChecked = true;
        this.setAllStateIndeterminate = false;
      }
    }
  }

  get controls() {
    return this.checkboxGroupFrom.controls['list'] as FormArray;
  }

  createContols(options: CheckboxGroupOption[]) {
    const arr = options.map(x => {
      return new FormControl(x.checked || false);
    });
    return new FormArray(arr);
  }

  getSelectedValues(option?: any, item?: any): void {
    this.selectedValues = this.controls['controls'].map((x, i) => {
      return x.value && this.options[i].value;
    });

    // const findAllCheck = this.selectedValues.find(x => x.toString() !== 'false');
    const isAnyChecked = this.selectedValues.includes(false);
    const isEveryUnChecked = this.selectedValues.every(x => x === false);
    if (isAnyChecked) {
      if (isEveryUnChecked) {
        this.setAllStateChecked = false;
        this.setAllStateIndeterminate = false;
      } else {
        this.setAllStateChecked = false;
        this.setAllStateIndeterminate = true;
      }
    } else {
      this.setAllStateChecked = true;
      this.setAllStateIndeterminate = false;
    }
    this.getFilterSelectedValue();
  }

  getFilterSelectedValue(): void {
    const valus = this.selectedValues.filter(x => x);
    this.checkboxGroupValues.emit(valus);
  }

  getSelecteAll(event: Event): void {
    const e = event.target as HTMLInputElement
    if (e && e.checked) {
      this.controls['controls'].forEach(x => {
        x.patchValue(true);
      })
    } else {
      this.controls['controls'].forEach(x => {
        x.patchValue(false);
      })
    }
    this.selectedValues = this.controls['controls'].map((x, i) => {
      return x.value && this.options[i].value;
    });
    this.getFilterSelectedValue();
  }

  setAllOptionState(value: CHECKBOX_STATES): void {
    if (value === CHECKBOX_STATES.Indeterminate) {
      this.setAllStateChecked = false;
      this.setAllStateIndeterminate = true;
    } else {
      this.setAllStateIndeterminate = false;
      this.setAllStateChecked = value === CHECKBOX_STATES.Checked;
    }
  }

}
