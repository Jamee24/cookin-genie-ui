import {
  Component,
  Input,
  Output,
  EventEmitter,
  forwardRef,
  OnInit,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormArray,
  FormControl,
  FormGroup,
  FormsModule,
  NG_VALUE_ACCESSOR,
  ReactiveFormsModule,
} from '@angular/forms';
import {
  CheckboxGroupDirection,
  CheckboxGroupOption,
  CheckboxPosition,
} from './checkbox-group.type';
import { CHECKBOX_STATES } from '@cookingenie/utility';

const positionClasses: Record<CheckboxPosition, string> = {
  start: 'checkbox-group-label--start',
  end: 'checkbox-group-label--end',
};
const buildPostionClass = (position: CheckboxPosition = 'start') => {
  return `${positionClasses[position]}`;
};
@Component({
  selector: 'app-checkbox-group',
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
  @Input() options: CheckboxGroupOption[] = [];
  @Input() direction: CheckboxGroupDirection | '' = 'vertical';
  @Input() labelClasses = '';
  @Input() optionSelectAll = '';
  @Input() set checkBoxAlignment(position: CheckboxPosition) {
    this.checkboxPositionClass = buildPostionClass(position);
  }
  @Input() state!: CHECKBOX_STATES;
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
      list: new FormArray(this.createControls(this.options)),
    });
    if (this.optionSelectAll) {
      this.updateAllState();
    }
  }

  get controls() {
    return this.checkboxGroupFrom.get('list') as FormArray;
  }

  getSelecteAll(event: Event): void {
    const e = event.target as HTMLInputElement;
    if (e && e.checked) {
      this.controls['controls'].forEach((x) => {
        x.patchValue(true);
      });
    } else {
      this.controls['controls'].forEach((x) => {
        x.patchValue(false);
      });
    }
    this.selectedValues = this.controls['controls'].map((x, i) => {
      return x.value && this.options[i].value;
    });
    this.getFilterSelectedValue();
  }

  getFilterSelectedValue(): void {
    const valus = this.selectedValues.filter((x) => x);
    this.checkboxGroupValues.emit(valus);
  }

  createControls(options: CheckboxGroupOption[]) {
    return options.map((x) => {
      return new FormControl(x.checked || false);
    });
  }

  updateAllState() {
    const isAnyChecked = this.controls.value.includes(false);
    const isEveryUnChecked = this.controls.value.every((x) => !x);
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

  getSelectedValues(option: any, item: any): void {
    this.selectedValues = this.controls.value.map((x, i) => {
      return x && this.options[i].value;
    });

    const isAnyChecked = this.selectedValues.includes(false);
    const isEveryUnChecked = this.selectedValues.every((x) => x === false);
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
    this.getFilteredSelectedValue();
  }

  getFilteredSelectedValue(): void {
    const values = this.selectedValues.filter((x) => x);
    this.checkboxGroupValues.emit(values);
  }

  getSelectAll(event: Event): void {
    const e = event.target as HTMLInputElement;
    if (e && e.checked) {
      this.controls.value.forEach((_, index) => {
        this.controls.at(index).patchValue(true);
      });
    } else {
      this.controls.value.forEach((_, index) => {
        this.controls.at(index).patchValue(false);
      });
    }
    this.selectedValues = this.controls.value.map((_, i) => {
      return this.controls.at(i).value && this.options[i].value;
    });
    this.getFilteredSelectedValue();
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
