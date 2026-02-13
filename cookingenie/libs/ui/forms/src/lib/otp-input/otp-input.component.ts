import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Subscription } from 'rxjs';

export interface OtpInputItem {
  value?: number;
  valid: boolean;
}

export interface OtpChangeEvent {
  isValid: boolean;
  value: string;
}

@Component({
  selector: 'cg-otp-input',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './otp-input.component.html',
  styleUrls: ['./otp-input.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OtpInputComponent implements OnInit, OnDestroy {
  @Input() set length(value: number) {
    this.inputs.clear();
    this._length = value;
    for (let i = 1; i <= value; i++) {
      this.inputs.push(
        new FormControl(i, [
          Validators.required,
          Validators.pattern('[0-9]'),
          Validators.maxLength(1),
        ])
      );
    }
  }
  @Input() set value(val: string) {
    this._value = val;
    this.inputs.controls.forEach((ctrl: FormControl, i: number) => {
      ctrl.setValue(this._value[i] || '');
    })
  };

  @Input() isOtpInvalid = false;

  @Output() valueChange = new EventEmitter<OtpChangeEvent>();

  @ViewChild('inputBox') inputbox!: ElementRef<HTMLDivElement>;

  inputGroup: FormGroup = this.fb.group({
    inputs: this.fb.array([]),
  });
  private _length!: number;
  private _value!: string;

  formSubscription!: Subscription;

  constructor(private fb: FormBuilder) {
    // Default Otp Length
    this.length = 4;
  }

  get inputs(): FormArray<FormControl> {
    return this.inputGroup.get('inputs') as FormArray<FormControl>;
  }

  ngOnInit(): void {
    this.formSubscription = this.inputs.valueChanges.subscribe({
      next: (values: string[]) => {
        this.valueChange.emit({
          isValid: this.inputs.valid,
          value: values.join('')
        })
      }
    });
  }

  ngOnDestroy(): void {
    this.formSubscription?.unsubscribe()
  }

  onInput(ev: KeyboardEvent, idx: number): boolean {
    const { code, key } = ev;

    const currCtrl = this.inputs.controls[idx];

    if (currCtrl.pristine) {
      currCtrl.markAsDirty();
    }

    if (code === 'Tab') {
      return true;
    }

    if (code === 'Backspace' ||  code === 'Delete') {
      this.inputs.controls[idx].setValue('');

      if (idx > 0) {
        const prevField = this.inputbox.nativeElement.children[
          idx - 1
        ] as HTMLInputElement;
        prevField.focus();
        prevField.select();
      }
    }
    

    if (code.includes('Digit') || (code.includes('Numpad') && !isNaN(Number(key)))) {
      if (idx === this._length - 1) {
        return true;
      }

      this.inputs.controls[idx].setValue(ev.key);
      const nextField = this.inputbox.nativeElement.children[
        idx + 1
      ] as HTMLInputElement;
      nextField.focus();
      nextField.select();
    }

    return false;
  }
}
