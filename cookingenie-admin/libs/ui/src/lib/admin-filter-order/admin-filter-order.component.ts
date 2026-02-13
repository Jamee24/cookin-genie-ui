import { CommonModule } from '@angular/common';
import {
  Component,
  OnInit,
  Output,
  EventEmitter,
  HostListener,
  ElementRef,
} from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
} from '@angular/forms';
import { BsDatepickerConfig, BsDatepickerModule } from 'ngx-bootstrap/datepicker';
@Component({
  selector: 'app-admin-filter-order',
  standalone: true,
  imports: [CommonModule, BsDatepickerModule, ReactiveFormsModule],
  templateUrl: './admin-filter-order.component.html',
  styleUrls: ['./admin-filter-order.component.scss'],
})
export class AdminFilterOrderComponent implements OnInit {
  filterAdmin = false;
  filterFormAdmin!: FormGroup;
  colorTheme = 'theme-dark-blue';
  bsConfig: Partial<BsDatepickerConfig>;
  @Output() filterSearch = new EventEmitter<any>();
  constructor(private _fb: FormBuilder, private eRef: ElementRef) {
    this.bsConfig = Object.assign(
      {},
      {
        containerClass: this.colorTheme,
        isAnimated: true,
        showWeekNumbers: false,
      }
    );
  }
  ngOnInit() {
    this.setForm();
  }
  filtterToggle() {
    this.filterAdmin = !this.filterAdmin;
  }
  setForm() {
    this.filterFormAdmin = this._fb.group(
      {
        FromDate: [null],
        Todate: [null],
        Status: [null],
        Mode: [null],
        CookingFromDate: [null],
        CookingToDate: [null],
        ackStatus:[null]
      },
      { validators: this.atLeastOneValidator }
    );
  }

  public atLeastOneValidator: ValidatorFn = (
    control: FormGroup
  ): ValidationErrors | null => {
    let controls = control.controls;
    if (controls) {
      let theOne = Object.keys(controls).findIndex(
        (key) => controls[key].value !== ''
      );
      if (theOne === -1) {
        return {
          atLeastOneRequired: {
            text: 'At least one should be selected',
          },
        };
      }
    }
  };
  onSubmit() {
    if (this.filterFormAdmin.status === 'VALID') {
      this.filterSearch.emit(this.filterFormAdmin.value);
      this.filterAdmin = false;
    }
  }

  reset() {
    this.setForm();
    this.filterSearch.emit(this.filterFormAdmin.value);
    this.filterAdmin = false;
  }

  @HostListener('document:click', ['$event'])
  clickout(event: any) {
    if (!this.eRef.nativeElement.contains(event.target)) {
      if (
        event.target.offsetParent !== null &&
        event.target.offsetParent.tagName !== 'NGB-DATEPICKER'
      ) {
        this.filterAdmin = false;
      }
    }
  }
}
